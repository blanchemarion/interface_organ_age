# Backend Setup Guide

This guide will help you set up the Python Flask backend that powers the organ age predictions using trained machine learning models.

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- Anthropic API key (get one at https://console.anthropic.com/)

## 🚀 Quick Start

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create Virtual Environment (Recommended)

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Flask (web framework)
- flask-cors (CORS support for frontend)
- numpy (numerical computing)
- scikit-learn (ML model support)
- anthropic (Claude API client)
- python-dotenv (environment variables)

### Step 4: Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
# On Windows (PowerShell)
echo ANTHROPIC_API_KEY=sk-ant-your-api-key-here > .env

# On macOS/Linux
echo "ANTHROPIC_API_KEY=sk-ant-your-api-key-here" > .env
```

Or create it manually with this content:

```env
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
```

**Replace `sk-ant-your-api-key-here` with your actual Anthropic API key.**

### Step 5: Run the Backend Server

```bash
python app.py
```

You should see:

```
==================================================
🧬 BioChron Organ Age Prediction API
==================================================
Models loaded: 5
Scalers loaded: 5
==================================================

 * Running on http://127.0.0.1:5000
```

The backend is now running and ready to accept requests!

## 🧪 Testing the Backend

### Test 1: Health Check

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "healthy",
  "models_loaded": ["liver", "kidney", "cardio_metabolic", "immune", "hematologic"]
}
```

### Test 2: Get Model Information

```bash
curl http://localhost:5000/api/models/info
```

This will return information about each loaded model including accuracy metrics.

### Test 3: Make a Prediction

```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "chronological_age": 45,
    "biomarkers": {
      "ALT": 25,
      "AST": 28,
      "Creatinine": 0.9,
      "eGFR": 95,
      "LDL": 95,
      "HDL": 55
    }
  }'
```

## 📁 Project Structure

```
backend/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── .env               # Environment variables (create this)
├── .env.example       # Environment variables template
└── .gitignore         # Git ignore rules
```

## 🔧 API Endpoints

### 1. Health Check
- **URL**: `GET /health`
- **Description**: Check if the API is running and models are loaded
- **Response**: Server status and list of loaded models

### 2. Predict Organ Ages
- **URL**: `POST /api/predict`
- **Description**: Predict biological ages for all organ systems
- **Input**:
  ```json
  {
    "chronological_age": 45,
    "biomarkers": {
      "ALT": 25,
      "AST": 28,
      ...
    }
  }
  ```
- **Output**:
  ```json
  {
    "chronological_age": 45,
    "predictions": {
      "liver": {
        "age": 42,
        "age_gap": -3,
        "biomarkers_used": ["ALT", "AST", ...]
      },
      ...
    }
  }
  ```

### 3. Generate Clinical Report
- **URL**: `POST /api/generate-report`
- **Description**: Generate AI-powered clinical report using Claude
- **Input**:
  ```json
  {
    "chronological_age": 45,
    "organ_ages": {
      "liver": {"age": 42, "age_gap": -3},
      ...
    },
    "biomarkers": {
      "ALT": 25,
      ...
    }
  }
  ```
- **Output**:
  ```json
  {
    "success": true,
    "report": "Clinical report text...",
    "usage": {
      "input_tokens": 1234,
      "output_tokens": 1567
    }
  }
  ```

### 4. Model Information
- **URL**: `GET /api/models/info`
- **Description**: Get information about loaded models and their performance
- **Response**: Model types, accuracy metrics, and biomarkers for each organ

## 🔐 Security Notes

⚠️ **Important Security Considerations:**

1. **API Key Security**: Never commit your `.env` file to git. It's already in `.gitignore`.

2. **Development vs Production**: This backend is configured for development. For production:
   - Disable Flask debug mode
   - Use a production WSGI server (e.g., Gunicorn)
   - Implement proper authentication
   - Use HTTPS
   - Add rate limiting

3. **CORS**: Currently allows all origins for development. Restrict this in production.

## 🐛 Troubleshooting

### Problem: Models not loading

**Error**: `Error loading X model: [Errno 2] No such file or directory`

**Solution**: Ensure the `models` folder is in the parent directory of `backend`:
```
project/
├── models/           # Models should be here
│   ├── liver/
│   ├── kidney/
│   └── ...
└── backend/
    └── app.py
```

### Problem: Import errors

**Error**: `ModuleNotFoundError: No module named 'flask'`

**Solution**: Make sure you've activated the virtual environment and installed dependencies:
```bash
# Activate venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt
```

### Problem: Anthropic API errors

**Error**: `ANTHROPIC_API_KEY not configured`

**Solution**: 
1. Check that `.env` file exists in the `backend` directory
2. Verify the API key format starts with `sk-ant-`
3. Restart the Flask server after creating `.env`

### Problem: Port already in use

**Error**: `Address already in use`

**Solution**: Change the port in `app.py` (last line):
```python
app.run(debug=True, port=5001)  # Change to different port
```

And update frontend to use the new port in `src/App.jsx`.

## 💰 API Cost Estimation

### Anthropic Claude API Costs

Each clinical report generation uses:
- **Model**: Claude 3.5 Sonnet
- **Input tokens**: ~1,000-1,500 tokens
- **Output tokens**: ~2,000-3,000 tokens
- **Estimated cost**: $0.02-$0.03 per report

Current pricing (as of Jan 2024):
- Input: $3 per million tokens
- Output: $15 per million tokens

Visit [Anthropic Pricing](https://www.anthropic.com/pricing) for current rates.

## 📝 Model Information

The backend uses trained machine learning models for each organ system:

| Organ | Model Type | Test MAE | Test R² | Biomarkers |
|-------|-----------|----------|---------|------------|
| Liver | Gradient Boosting | 12.77 years | 0.297 | 7 markers |
| Kidney | Gradient Boosting | 13.72 years | 0.199 | 5 markers |
| Cardio/Metabolic | Gradient Boosting | 11.03 years | 0.422 | 11 markers |
| Immune | Linear Regression | 15.31 years | 0.094 | 5 markers |
| Hematologic | Gradient Boosting | 15.46 years | 0.023 | 4 markers |

**Note**: Lower MAE (Mean Absolute Error) is better. R² ranges from 0-1, where 1 is perfect prediction.

## 🔄 Development Workflow

1. **Start Backend**: `python app.py` (in backend directory)
2. **Start Frontend**: `npm run dev` (in project root)
3. **Test Changes**: Both will auto-reload on file changes
4. **Check Logs**: Backend logs appear in terminal

## 📚 Additional Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [scikit-learn Documentation](https://scikit-learn.org/)

---

**Ready to run the full application?** Make sure the backend is running, then check [COMPLETE_SETUP.md](./COMPLETE_SETUP.md) for frontend setup!

