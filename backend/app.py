"""
Dog Breed Classification API
Flask backend for serving the PyTorch ResNet50 model
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
from torchvision import models, transforms
from torchvision.models import ResNet50_Weights
from PIL import Image
import io
import base64
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

# Configuration
MODEL_PATH = os.environ.get('MODEL_PATH', 'model/dog_breed_model_deployment.pth')
DEVICE = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

# Global variables for model and label encoder
model = None
label_encoder_classes = None
IMG_SIZE = 224

# Image preprocessing (same as training)
transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])


def create_model(num_classes):
    """Create the same model architecture used during training"""
    base_model = models.resnet50(weights=None)
    num_features = base_model.fc.in_features
    base_model.fc = nn.Sequential(
        nn.Linear(num_features, 512),
        nn.ReLU(),
        nn.Dropout(0.5),
        nn.Linear(512, num_classes)
    )
    return base_model


def load_model():
    """Load the trained model and label encoder"""
    global model, label_encoder_classes
    
    if not os.path.exists(MODEL_PATH):
        print(f"Warning: Model file not found at {MODEL_PATH}")
        print("Please place your 'dog_breed_model_deployment.pth' in the 'model' folder")
        return False
    
    try:
        # Load checkpoint
        checkpoint = torch.load(MODEL_PATH, map_location=DEVICE, weights_only=False)
        
        # Get breed names from checkpoint
        label_encoder_classes = checkpoint.get('breed_names', checkpoint.get('label_encoder').classes_.tolist())
        num_classes = len(label_encoder_classes)
        
        # Create and load model
        model = create_model(num_classes)
        model.load_state_dict(checkpoint['model_state_dict'])
        model = model.to(DEVICE)
        model.eval()
        
        print(f"✓ Model loaded successfully!")
        print(f"  - Device: {DEVICE}")
        print(f"  - Number of breeds: {num_classes}")
        print(f"  - Validation accuracy: {checkpoint.get('val_acc', 'N/A')}%")
        
        return True
    except Exception as e:
        print(f"Error loading model: {e}")
        return False


def preprocess_image(image_file):
    """Preprocess image for model input"""
    image = Image.open(image_file).convert('RGB')
    image_tensor = transform(image).unsqueeze(0).to(DEVICE)
    return image_tensor, image


def predict(image_tensor, top_k=5):
    """Make prediction on preprocessed image"""
    with torch.no_grad():
        outputs = model(image_tensor)
        probabilities = torch.nn.functional.softmax(outputs, dim=1)[0]
    
    # Get top-k predictions
    top_probs, top_indices = torch.topk(probabilities, top_k)
    
    predictions = []
    for prob, idx in zip(top_probs, top_indices):
        breed = label_encoder_classes[idx.item()]
        confidence = round(prob.item() * 100, 2)
        predictions.append({
            'breed': breed,
            'confidence': confidence
        })
    
    return predictions


@app.route('/', methods=['GET'])
def home():
    """API home endpoint"""
    return jsonify({
        'message': 'Dog Breed Classification API',
        'status': 'running',
        'model_loaded': model is not None,
        'endpoints': {
            'POST /predict': 'Upload an image to classify dog breed',
            'GET /breeds': 'Get list of all supported breeds',
            'GET /health': 'Check API health status'
        }
    })


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'device': str(DEVICE),
        'num_breeds': len(label_encoder_classes) if label_encoder_classes else 0
    })


@app.route('/breeds', methods=['GET'])
def get_breeds():
    """Get list of all supported dog breeds"""
    if label_encoder_classes is None:
        return jsonify({'error': 'Model not loaded'}), 503
    
    return jsonify({
        'breeds': label_encoder_classes,
        'total': len(label_encoder_classes)
    })


@app.route('/predict', methods=['POST'])
def predict_breed():
    """
    Predict dog breed from uploaded image
    
    Accepts:
        - multipart/form-data with 'image' file
        - JSON with 'image' as base64 encoded string
    
    Returns:
        - Top 5 predicted breeds with confidence scores
    """
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 503
    
    try:
        # Check if image is in request files
        if 'image' in request.files:
            image_file = request.files['image']
            if image_file.filename == '':
                return jsonify({'error': 'No image selected'}), 400
            image_tensor, original_image = preprocess_image(image_file)
        
        # Check if image is base64 encoded in JSON
        elif request.is_json and 'image' in request.json:
            image_data = request.json['image']
            # Remove data URL prefix if present
            if ',' in image_data:
                image_data = image_data.split(',')[1]
            image_bytes = base64.b64decode(image_data)
            image_file = io.BytesIO(image_bytes)
            image_tensor, original_image = preprocess_image(image_file)
        
        else:
            return jsonify({'error': 'No image provided. Send image as file or base64'}), 400
        
        # Get predictions
        predictions = predict(image_tensor, top_k=5)
        
        return jsonify({
            'success': True,
            'predictions': predictions,
            'top_prediction': predictions[0] if predictions else None
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.errorhandler(404)
def not_found(e):
    return jsonify({'error': 'Endpoint not found'}), 404


@app.errorhandler(500)
def server_error(e):
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    print("="*50)
    print("Dog Breed Classification API")
    print("="*50)
    
    # Load model on startup
    if load_model():
        print("\n✓ API is ready!")
    else:
        print("\n⚠ API started without model. Please add the model file.")
    
    print("\nStarting server...")
    print("API will be available at: http://localhost:5000")
    print("="*50)
    
    app.run(host='0.0.0.0', port=5000, debug=True)
