import React, { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [breeds, setBreeds] = useState([]);
  const [searchBreed, setSearchBreed] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const API_URL = 'http://localhost:5000';

  // Handle scroll for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch breeds from API
  useEffect(() => {
    fetch(`${API_URL}/breeds`)
      .then(res => res.json())
      .then(data => {
        if (data.breeds) {
          setBreeds(data.breeds);
        }
      })
      .catch(err => {
        // Fallback breeds if API not available
        setBreeds([
          'affenpinscher', 'afghan_hound', 'african_hunting_dog', 'airedale', 'american_staffordshire_terrier',
          'appenzeller', 'australian_terrier', 'basenji', 'basset', 'beagle', 'bedlington_terrier',
          'bernese_mountain_dog', 'black-and-tan_coonhound', 'blenheim_spaniel', 'bloodhound', 'bluetick',
          'border_collie', 'border_terrier', 'borzoi', 'boston_bull', 'bouvier_des_flandres', 'boxer',
          'brabancon_griffon', 'briard', 'brittany_spaniel', 'bull_mastiff', 'cairn', 'cardigan',
          'chesapeake_bay_retriever', 'chihuahua', 'chow', 'clumber', 'cocker_spaniel', 'collie',
          'curly-coated_retriever', 'dandie_dinmont', 'dhole', 'dingo', 'doberman', 'english_foxhound',
          'english_setter', 'english_springer', 'entlebucher', 'eskimo_dog', 'flat-coated_retriever',
          'french_bulldog', 'german_shepherd', 'german_short-haired_pointer', 'giant_schnauzer',
          'golden_retriever', 'gordon_setter', 'great_dane', 'great_pyrenees', 'greater_swiss_mountain_dog',
          'groenendael', 'ibizan_hound', 'irish_setter', 'irish_terrier', 'irish_water_spaniel',
          'irish_wolfhound', 'italian_greyhound', 'japanese_spaniel', 'keeshond', 'kelpie', 'kerry_blue_terrier',
          'komondor', 'kuvasz', 'labrador_retriever', 'lakeland_terrier', 'leonberg', 'lhasa',
          'malamute', 'malinois', 'maltese_dog', 'mexican_hairless', 'miniature_pinscher', 'miniature_poodle',
          'miniature_schnauzer', 'newfoundland', 'norfolk_terrier', 'norwegian_elkhound', 'norwich_terrier',
          'old_english_sheepdog', 'otterhound', 'papillon', 'pekinese', 'pembroke', 'pomeranian',
          'pug', 'redbone', 'rhodesian_ridgeback', 'rottweiler', 'saint_bernard', 'saluki',
          'samoyed', 'schipperke', 'scotch_terrier', 'scottish_deerhound', 'sealyham_terrier',
          'shetland_sheepdog', 'shih-tzu', 'siberian_husky', 'silky_terrier', 'soft-coated_wheaten_terrier',
          'staffordshire_bullterrier', 'standard_poodle', 'standard_schnauzer', 'sussex_spaniel',
          'tibetan_mastiff', 'tibetan_terrier', 'toy_poodle', 'toy_terrier', 'vizsla', 'walker_hound',
          'weimaraner', 'welsh_springer_spaniel', 'west_highland_white_terrier', 'whippet',
          'wire-haired_fox_terrier', 'yorkshire_terrier'
        ]);
      });
  }, []);

  // Filter breeds based on search
  const filteredBreeds = breeds.filter(breed =>
    breed.toLowerCase().includes(searchBreed.toLowerCase())
  );

  const handleImageChange = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setPredictions(null);
      setError(null);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleImageChange(file);
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    handleImageChange(file);
  }, []);

  const handlePredict = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setPredictions(data.predictions);
      } else {
        setError(data.error || 'Failed to classify image');
      }
    } catch (err) {
      setError('Failed to connect to API. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreview(null);
    setPredictions(null);
    setError(null);
  };

  const formatBreedName = (breed) => {
    return breed
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const scrollToSection = (sectionId) => {
    setCurrentPage('home');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // ==================== RENDER PAGES ====================

  // Landing Page / Home
  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-badge">🤖 AI-Powered Technology</div>
          <h1 className="hero-title">
            Discover Your Dog's
            <span className="gradient-text"> Breed</span>
          </h1>
          <p className="hero-subtitle">
            Upload a photo and let our advanced AI identify your dog's breed instantly. 
            Powered by deep learning with 85%+ accuracy across 120 different breeds.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => setCurrentPage('identify')}>
              <span>🔍</span> Identify Breed
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('how-it-works')}>
              <span>▶️</span> How It Works
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">120</span>
              <span className="stat-label">Dog Breeds</span>
            </div>
            <div className="stat">
              <span className="stat-number">85%+</span>
              <span className="stat-label">Accuracy</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Images Trained</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-dog-card">
            <div className="dog-emoji">🐕</div>
            <div className="scanning-line"></div>
            <div className="result-popup">
              <span className="breed-label">Golden Retriever</span>
              <span className="confidence-label">95.2% Match</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2>Why Choose Our Identifier?</h2>
          <p>Built with cutting-edge technology for accurate and fast results</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>🧠</span>
            </div>
            <h3>Deep Learning AI</h3>
            <p>Powered by ResNet50 neural network trained on thousands of dog images for precise identification.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>⚡</span>
            </div>
            <h3>Instant Results</h3>
            <p>Get your dog's breed identified in seconds. No waiting, no delays - just quick, accurate results.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>🎯</span>
            </div>
            <h3>High Accuracy</h3>
            <p>Our model achieves 85%+ accuracy with 97%+ Top-5 accuracy for reliable breed identification.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>📱</span>
            </div>
            <h3>Easy to Use</h3>
            <p>Simply drag & drop or upload your dog's photo. No signup required - completely free to use.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>🐕</span>
            </div>
            <h3>120 Breeds</h3>
            <p>Comprehensive database covering 120 different dog breeds from around the world.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span>🔒</span>
            </div>
            <h3>Privacy First</h3>
            <p>Your images are processed securely and never stored. Your privacy is our priority.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Three simple steps to identify your dog's breed</p>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-icon">📤</div>
            <h3>Upload Photo</h3>
            <p>Take or upload a clear photo of your dog. Make sure the face is visible for best results.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-icon">🤖</div>
            <h3>AI Analysis</h3>
            <p>Our deep learning model analyzes the image, examining features like face shape, ears, and coat.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-icon">✨</div>
            <h3>Get Results</h3>
            <p>Receive instant breed identification with confidence scores and top 5 possible matches.</p>
          </div>
        </div>
        <div className="cta-container">
          <button className="btn btn-primary btn-large" onClick={() => setCurrentPage('identify')}>
            <span>🚀</span> Try It Now - It's Free!
          </button>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-section" id="technology">
        <div className="section-header">
          <h2>Powered By Advanced Technology</h2>
          <p>Built with industry-leading tools and frameworks</p>
        </div>
        <div className="tech-grid">
          <div className="tech-item">
            <div className="tech-logo">🔥</div>
            <span>PyTorch</span>
          </div>
          <div className="tech-item">
            <div className="tech-logo">🧠</div>
            <span>ResNet50</span>
          </div>
          <div className="tech-item">
            <div className="tech-logo">⚛️</div>
            <span>React</span>
          </div>
          <div className="tech-item">
            <div className="tech-logo">🐍</div>
            <span>Python</span>
          </div>
          <div className="tech-item">
            <div className="tech-logo">🌶️</div>
            <span>Flask</span>
          </div>
          <div className="tech-item">
            <div className="tech-logo">📊</div>
            <span>Transfer Learning</span>
          </div>
        </div>
      </section>

      {/* Breeds Preview Section */}
      <section className="breeds-preview" id="breeds-preview">
        <div className="section-header">
          <h2>120 Breeds We Can Identify</h2>
          <p>From popular breeds to rare ones - we've got them all covered</p>
        </div>
        <div className="breeds-scroll">
          {breeds.slice(0, 20).map((breed, index) => (
            <div key={index} className="breed-chip">
              {formatBreedName(breed)}
            </div>
          ))}
          <div className="breed-chip more" onClick={() => setCurrentPage('breeds')}>
            +{breeds.length - 20} more
          </div>
        </div>
        <button className="btn btn-secondary" onClick={() => setCurrentPage('breeds')}>
          <span>📋</span> View All Breeds
        </button>
      </section>
    </>
  );

  // Identify Page
  const renderIdentify = () => (
    <section className="identify-section">
      <div className="identify-container">
        <div className="identify-header">
          <h1>🔍 Identify Dog Breed</h1>
          <p>Upload a photo of your dog and our AI will identify its breed</p>
        </div>

        <div className="identify-card">
          {/* Upload Section */}
          <div 
            className={`upload-zone ${dragActive ? 'drag-active' : ''} ${preview ? 'has-image' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {preview ? (
              <div className="preview-container">
                <img src={preview} alt="Selected dog" className="preview-image" />
                <button className="change-image-btn" onClick={handleReset}>
                  ✕ Remove
                </button>
              </div>
            ) : (
              <div className="upload-content">
                <div className="upload-icon">
                  <span>📸</span>
                </div>
                <h3>Drag & Drop your dog image here</h3>
                <p className="upload-or">or</p>
                <label className="upload-btn">
                  <span>📁</span> Browse Files
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    hidden
                  />
                </label>
                <p className="upload-hint">Supports: JPG, PNG, WEBP • Max 10MB</p>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message">
              <span>⚠️</span> {error}
            </div>
          )}

          {/* Predict Button */}
          {preview && !predictions && (
            <button 
              className={`predict-btn ${loading ? 'loading' : ''}`}
              onClick={handlePredict}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Analyzing Image...
                </>
              ) : (
                <>
                  <span>🔍</span> Identify Breed
                </>
              )}
            </button>
          )}

          {/* Results Section */}
          {predictions && (
            <div className="results">
              <div className="results-header">
                <h2>🎉 Analysis Complete!</h2>
              </div>
              
              <div className="top-result">
                <div className="result-badge">🏆 Best Match</div>
                <h2 className="breed-name">{formatBreedName(predictions[0].breed)}</h2>
                <div className="confidence-ring">
                  <svg viewBox="0 0 100 100">
                    <circle className="bg" cx="50" cy="50" r="45" />
                    <circle 
                      className="progress" 
                      cx="50" 
                      cy="50" 
                      r="45"
                      style={{
                        strokeDasharray: `${predictions[0].confidence * 2.83} 283`
                      }}
                    />
                  </svg>
                  <div className="confidence-text">
                    <span className="percentage">{predictions[0].confidence.toFixed(1)}%</span>
                    <span className="label">confidence</span>
                  </div>
                </div>
              </div>

              <div className="other-results">
                <h4>Other Possible Breeds</h4>
                <div className="predictions-list">
                  {predictions.slice(1).map((pred, index) => (
                    <div key={index} className="prediction-item">
                      <span className="prediction-rank">#{index + 2}</span>
                      <span className="prediction-breed">{formatBreedName(pred.breed)}</span>
                      <div className="prediction-bar-container">
                        <div 
                          className="prediction-bar"
                          style={{ width: `${Math.max(pred.confidence, 2)}%` }}
                        ></div>
                      </div>
                      <span className="prediction-confidence">{pred.confidence.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="try-again-btn" onClick={handleReset}>
                <span>🔄</span> Identify Another Dog
              </button>
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className="tips-section">
          <h3>📸 Tips for Best Results</h3>
          <div className="tips-grid">
            <div className="tip">
              <span>✓</span>
              <p>Use a clear, well-lit photo</p>
            </div>
            <div className="tip">
              <span>✓</span>
              <p>Make sure dog's face is visible</p>
            </div>
            <div className="tip">
              <span>✓</span>
              <p>Avoid blurry or dark images</p>
            </div>
            <div className="tip">
              <span>✓</span>
              <p>One dog per photo works best</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Breeds Page
  const renderBreeds = () => (
    <section className="breeds-section">
      <div className="breeds-container">
        <div className="breeds-header">
          <h1>🐕 All 120 Dog Breeds</h1>
          <p>Browse all the breeds our AI can identify</p>
          
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search breeds..."
              value={searchBreed}
              onChange={(e) => setSearchBreed(e.target.value)}
            />
            {searchBreed && (
              <button className="clear-search" onClick={() => setSearchBreed('')}>✕</button>
            )}
          </div>
        </div>

        <div className="breeds-count">
          Showing {filteredBreeds.length} of {breeds.length} breeds
        </div>

        <div className="breeds-grid">
          {filteredBreeds.map((breed, index) => (
            <div key={index} className="breed-card">
              <div className="breed-card-icon">🐕</div>
              <span className="breed-card-name">{formatBreedName(breed)}</span>
              <span className="breed-card-index">#{index + 1}</span>
            </div>
          ))}
        </div>

        {filteredBreeds.length === 0 && (
          <div className="no-results">
            <span>🔍</span>
            <p>No breeds found matching "{searchBreed}"</p>
            <button onClick={() => setSearchBreed('')}>Clear Search</button>
          </div>
        )}

        <div className="breeds-cta">
          <p>Want to identify your dog's breed?</p>
          <button className="btn btn-primary" onClick={() => setCurrentPage('identify')}>
            <span>🔍</span> Identify Now
          </button>
        </div>
      </div>
    </section>
  );

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="paw-prints">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="paw" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${20 + Math.random() * 15}s`
            }}>🐾</span>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="nav-logo" onClick={() => setCurrentPage('home')}>
            <span>🐕</span>
            <span className="nav-title">BreedAI</span>
          </div>
          <div className="nav-links">
            <button 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
            <button 
              className={currentPage === 'identify' ? 'active' : ''} 
              onClick={() => setCurrentPage('identify')}
            >
              Identify
            </button>
            <button 
              className={currentPage === 'breeds' ? 'active' : ''} 
              onClick={() => setCurrentPage('breeds')}
            >
              All Breeds
            </button>
          </div>
          <button className="nav-cta" onClick={() => setCurrentPage('identify')}>
            Try Now
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'identify' && renderIdentify()}
        {currentPage === 'breeds' && renderBreeds()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span>🐕</span>
            <h3>BreedAI</h3>
            <p>AI-Powered Dog Breed Identification</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <button onClick={() => setCurrentPage('home')}>Home</button>
            <button onClick={() => setCurrentPage('identify')}>Identify Breed</button>
            <button onClick={() => setCurrentPage('breeds')}>All Breeds</button>
          </div>
          <div className="footer-tech">
            <h4>Built With</h4>
            <p>React • PyTorch • Flask</p>
            <p>ResNet50 • Transfer Learning</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Dog Breed Identifier | Built with ❤️ for Dog Lovers</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
