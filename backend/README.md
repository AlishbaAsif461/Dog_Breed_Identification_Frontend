# Dog Breed Classification API

A Flask REST API for classifying dog breeds using a PyTorch ResNet50 model.

## Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Add Model File

Copy your trained model file to the `model` folder:

```
backend/
├── model/
│   └── dog_breed_model_deployment.pth  <-- Place your model here
├── app.py
├── requirements.txt
└── README.md
```

The model file should be the `dog_breed_model_deployment.pth` file generated from your Jupyter notebook training.

### 3. Run the API

```bash
python app.py
```

The API will start at `http://localhost:5000`

## API Endpoints

### GET `/`
Returns API information and available endpoints.

### GET `/health`
Health check endpoint. Returns API status and model loading state.

### GET `/breeds`
Returns list of all 120 supported dog breeds.

### POST `/predict`
Classify a dog breed from an uploaded image.

**Option 1: File Upload (multipart/form-data)**
```bash
curl -X POST -F "image=@dog.jpg" http://localhost:5000/predict
```

**Option 2: Base64 JSON**
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"image": "base64_encoded_image_string"}' \
  http://localhost:5000/predict
```

**Response:**
```json
{
  "success": true,
  "predictions": [
    {"breed": "golden_retriever", "confidence": 95.42},
    {"breed": "labrador_retriever", "confidence": 2.15},
    {"breed": "flat-coated_retriever", "confidence": 1.23},
    {"breed": "chesapeake_bay_retriever", "confidence": 0.58},
    {"breed": "curly-coated_retriever", "confidence": 0.32}
  ],
  "top_prediction": {"breed": "golden_retriever", "confidence": 95.42}
}
```

## Frontend Integration Example

```javascript
// Using fetch API
const formData = new FormData();
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:5000/predict', {
  method: 'POST',
  body: formData
});

const result = await response.json();
console.log(result.top_prediction.breed);
```

## Production Deployment

For production, use Gunicorn:

```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Environment Variables

- `MODEL_PATH`: Path to the model file (default: `model/dog_breed_model_deployment.pth`)
