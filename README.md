# BioChron - Organ Age Analysis Interface

An interactive 3D web application for visualizing biological organ ages based on biomarker data from blood tests.

## 🧬 Features

- **Interactive 3D Visualizations**: Beautiful metallic organ models that respond to age predictions
- **Comprehensive Biomarker Input**: Support for 25+ biomarkers across 5 organ systems:
  - 🫀 **Cardio** (LDL, HDL, Triglycerides, Cholesterol, Blood Pressure)
  - 🛡️ **Immune** (CRP, WBC, Neutrophils, Lymphocytes, Platelets)
  - 💧 **Liver** (ALT, AST, GGT, ALP, Bilirubin, Albumin)
  - ⚡ **Metabolic** (Glucose, Insulin, HbA1c, C-Peptide, HOMA-IR)
  - 🔵 **Kidney** (Creatinine, eGFR, BUN, Urinary Albumin, ACR)
- **Real-time Age Gap Analysis**: Visual color coding shows which organs are aging faster or slower
- **Modern UI/UX**: Dark theme with smooth animations and responsive design

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16+ and npm (for frontend)
- **Python** 3.8+ and pip (for backend)
- **Anthropic API Key** (for AI-powered clinical reports)

### Installation

**⚠️ This application requires both frontend AND backend to run!**

#### Backend Setup (Required for predictions)

```bash
# 1. Navigate to backend
cd backend

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file with your Anthropic API key
echo "ANTHROPIC_API_KEY=sk-ant-your-key-here" > .env

# 5. Start backend server
python app.py
```

#### Frontend Setup

```bash
# In a NEW terminal window, from project root:

# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:3000
```

**📖 For detailed setup instructions, see [COMPLETE_SETUP.md](./COMPLETE_SETUP.md)**

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🏗️ Project Structure

```
interface_organ_age/
├── src/                          # Frontend React application
│   ├── App.jsx                   # Main UI component with 3D visualization
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles and Tailwind directives
├── backend/                      # Python Flask API
│   ├── app.py                    # Main API server with ML predictions
│   ├── requirements.txt          # Python dependencies
│   └── .env                      # API keys (create this)
├── models/                       # Trained ML models (NOT included in git)
│   ├── liver/best_model_gb.pkl
│   ├── kidney/best_model_gb.pkl
│   ├── cardio_metabolic/best_model_gb.pkl
│   ├── immune/best_model_linear.pkl
│   ├── hematologic/best_model_gb.pkl
│   └── scalers/                  # Feature scalers for each model
├── index.html                    # HTML template
├── package.json                  # Node.js dependencies and scripts
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── README.md                    # This file
├── COMPLETE_SETUP.md            # Full setup guide with both frontend & backend
├── BACKEND_SETUP.md             # Detailed backend setup instructions
└── SAMPLE_DATA.md               # Test data for the interface
```

## 🎨 Technology Stack

### Frontend
- **React 18** - UI framework
- **Three.js** - 3D graphics engine  
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library

### Backend
- **Flask** - Python web framework
- **scikit-learn** - Machine learning library
- **NumPy** - Numerical computing
- **Anthropic Claude API** - AI-powered clinical report generation

### Machine Learning Models
- **Gradient Boosting Regressors** - For liver, kidney, cardio_metabolic, hematologic
- **Linear Regression** - For immune system
- **StandardScaler** - Feature normalization

## 🧪 How to Use

1. **Enter Chronological Age**: Input your actual age at the top
2. **Input Biomarkers**: Fill in your blood test results across the organ panels
3. **Calculate**: Click "Access to Organ Ages" to see your biological age analysis
4. **Explore Results**: Interact with the 3D organ models to see detailed age predictions

### Color Coding Guide

- 🟢 **Green**: Organ age is 5+ years younger (excellent)
- 🔵 **Blue**: Organ age is younger (good)
- ⚪ **Silver**: Matches chronological age (neutral)
- 🟡 **Yellow**: Organ age is 1-5 years older (warning)
- 🔴 **Red**: Organ age is 5+ years older (needs attention)

## 🏛️ Architecture

The application uses a client-server architecture:

```
Frontend (React + Three.js)
    ↓
    HTTP Requests
    ↓
Backend (Flask API)
    ↓
    ├─→ Trained ML Models (.pkl) → Organ Age Predictions
    └─→ Anthropic Claude API → Clinical Report Generation
```

**Why this architecture?**
- ML models (Gradient Boosting) require Python/scikit-learn
- Separates concerns: UI in React, ML in Python
- Secure API key management on backend
- Easy to scale and deploy independently

## 🔧 Customization

### Using Your Own ML Models

The application currently uses pre-trained models in the `models/` folder:

**To replace with your models:**

1. Train your models with scikit-learn:
```python
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.preprocessing import StandardScaler

# Train your model
model = GradientBoostingRegressor()
model.fit(X_train, y_train)

# Save the model
import pickle
with open('models/liver/best_model_gb.pkl', 'wb') as f:
    pickle.dump(model, f)
```

2. Update biomarker list in `backend/app.py`:
```python
MODEL_CONFIG = {
    'liver': {
        'model_file': 'liver/best_model_gb.pkl',
        'biomarkers': ['ALT', 'AST', ...]  # Your biomarkers
    },
    # ...
}
```

3. Update frontend biomarker mapping in `src/App.jsx`

### Adding New Biomarkers

1. Update the `biomarkerToOrgan` object in `App.jsx`
2. Add your new biomarker and assign it to an organ system
3. The UI will automatically generate input fields

## 📝 Notes

- This is a demonstration interface. The prediction algorithm is currently using mock data.
- For production use, replace the prediction logic with your validated algorithm.
- Consider adding backend integration for data persistence and report generation.

## 🤝 Contributing

Feel free to customize and extend this interface for your specific needs!

## 📄 License

This project is provided as-is for educational and research purposes.

---

Built with ❤️ using React, Three.js, and modern web technologies.

