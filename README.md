# 🐕 Dog Breed Identification

An AI-powered web application that identifies dog breeds from images using deep learning. Built with PyTorch (ResNet50), Flask API, and React.js frontend.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![PyTorch](https://img.shields.io/badge/PyTorch-2.0+-red.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB.svg)
![Flask](https://img.shields.io/badge/Flask-3.0+-green.svg)

## 🎯 Features

- **120 Dog Breeds** - Identifies 120 different dog breeds
- **High Accuracy** - 85.18% accuracy, 97.51% top-5 accuracy
- **Real-time Predictions** - Get instant results with confidence scores
- **Beautiful UI** - Modern, responsive React frontend
- **Drag & Drop** - Easy image upload with drag and drop support
- **Breed Gallery** - Browse all 120 identifiable breeds

## 📊 Model Performance

| Metric | Value |
|--------|-------|
| Accuracy | 85.18% |
| Top-5 Accuracy | 97.51% |
| Precision | 97% |
| Recall | 87% |
| F1 Score | 0.92 |

## 🛠️ Tech Stack

- **Deep Learning:** PyTorch, ResNet50 (Transfer Learning)
- **Backend:** Flask, Flask-CORS
- **Frontend:** React.js, CSS3
- **Dataset:** [Kaggle Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification) (10,222 images)

---

## 📚 Dataset

This project uses the **Kaggle Dog Breed Identification** dataset:

📥 **[Download Dataset from Kaggle](https://www.kaggle.com/c/dog-breed-identification/data)**

- **Total Images:** 10,222
- **Training Images:** 8,177 (80%)
- **Validation Images:** 2,045 (20%)
- **Number of Breeds:** 120

---

## 🧠 Model Training

The training notebook is included in this repository:

📓 **`Dog_Breed_Classification_Training.ipynb`**

### Training Highlights:

- **Architecture:** ResNet50 (pretrained on ImageNet)
- **Transfer Learning:** Two-phase training
  - Phase 1: Freeze base layers, train classifier head (5 epochs)
  - Phase 2: Unfreeze and fine-tune all layers (10 epochs)
- **Data Augmentation:** 
  - Random rotation (±15°)
  - Horizontal flip
  - Color jitter
  - Random affine transformations
- **Optimizer:** Adam with learning rate scheduling
- **Loss Function:** Cross-Entropy Loss

### To Train Your Own Model:

1. Download the dataset from Kaggle
2. Open `Dog_Breed_Classification_Training.ipynb` in Jupyter/Colab
3. Update the dataset path in the notebook
4. Run all cells to train the model
5. The trained model will be saved as `dog_breed_model_deployment.pth`

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/AlishbaAsif461/Dog_Breed_Identification.git
cd Dog_Breed_Identification
```

### 2. Download the Model

The trained model file is too large for GitHub. Download it from:

📥 **[Download Model (Google Drive)](https://drive.google.com/file/d/1uIX53mhank_wrwRnmK6rlg-79vQ10ASl/view?usp=sharing)**

After downloading, place the `dog_breed_model_deployment.pth` file in the `backend/` folder:

```
Dog_Breed_Identification/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── dog_breed_model_deployment.pth  ← Place model here
├── dogbreed/
└── README.md
```

### 3. Run the Backend

```bash
# Navigate to backend folder
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend API will start at `http://localhost:5000`

### 4. Run the Frontend

Open a new terminal:

```bash
# Navigate to frontend folder
cd dogbreed

# Install dependencies
npm install

# Start the React app
npm start
```

The frontend will start at `http://localhost:3000`

---

## 📁 Project Structure

```
Dog_Breed_Identification/
├── Dog_Breed_Classification_Training.ipynb  # Model training notebook
├── README.md
├── .gitignore
│
├── backend/
│   ├── app.py                          # Flask API server
│   ├── requirements.txt                # Python dependencies
│   └── dog_breed_model_deployment.pth  # Trained model (download separately)
│
└── dogbreed/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                      # Main React component
    │   ├── App.css                     # Styles
    │   └── index.js                    # Entry point
    └── package.json
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| GET | `/health` | Health check |
| GET | `/breeds` | List all 120 breeds |
| POST | `/predict` | Predict breed from image |

### Example: Predict Breed

```bash
curl -X POST -F "file=@your_dog_image.jpg" http://localhost:5000/predict
```

Response:
```json
{
  "success": true,
  "predictions": [
    {"breed": "golden_retriever", "confidence": 0.95},
    {"breed": "labrador_retriever", "confidence": 0.03},
    {"breed": "irish_setter", "confidence": 0.01}
  ],
  "top_prediction": {
    "breed": "golden_retriever",
    "confidence": 0.95
  }
}
```

---

## 🐕 Supported Breeds

The model can identify 120 dog breeds including:

Afghan Hound, Airedale, Basenji, Beagle, Bloodhound, Bluetick, Border Collie, Boston Bull, Boxer, Briard, Chihuahua, Chow, Cocker Spaniel, Collie, Dalmatian, Doberman, German Shepherd, Golden Retriever, Great Dane, Husky, Labrador Retriever, Maltese, Poodle, Pug, Rottweiler, Saint Bernard, Samoyed, Shih Tzu, Yorkshire Terrier, and many more...

---

## 📸 Screenshots

### Landing Page
Beautiful landing page introducing the project with features and tech stack.

### Identify Page
Upload an image via drag & drop or file selection to get instant breed predictions.

### All Breeds Gallery
Browse and search through all 120 identifiable dog breeds.

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Dataset: [Kaggle Dog Breed Identification](https://www.kaggle.com/c/dog-breed-identification)
- Pre-trained Model: PyTorch ImageNet ResNet50
- Icons: Dog breed images from the dataset

---

Made with ❤️ using PyTorch, Flask & React
