# API Integration Guide

This guide explains how the frontend and backend communicate and how to customize the integration.

## 🔄 API Flow

### 1. Organ Age Prediction Flow

```
User fills form → Frontend collects data → POST /api/predict → Backend loads models 
→ Models make predictions → Return organ ages → Frontend displays 3D visualizations
```

### 2. Clinical Report Generation Flow

```
User clicks "Generate Report" → Frontend sends organ ages + biomarkers 
→ POST /api/generate-report → Backend formats prompt → Calls Anthropic API 
→ Claude generates report → Return to frontend → Display in modal
```

## 📡 API Endpoints

### 1. Predict Organ Ages

**Endpoint**: `POST http://localhost:5000/api/predict`

**Request Body**:
```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "AST": 28,
    "GGT": 18,
    "Creatinine": 0.9,
    "eGFR": 95,
    "LDL": 95,
    "HDL": 55,
    "Glucose": 92,
    "CRP": 1.2
  }
}
```

**Response**:
```json
{
  "chronological_age": 45,
  "predictions": {
    "liver": {
      "age": 42,
      "age_gap": -3,
      "biomarkers_used": ["ALT", "AST", "GGT", "ALP", "Bilirubin", "Albumin"]
    },
    "kidney": {
      "age": 48,
      "age_gap": 3,
      "biomarkers_used": ["Creatinine", "eGFR"]
    },
    "cardio_metabolic": {
      "age": 43,
      "age_gap": -2,
      "biomarkers_used": ["LDL", "HDL", "Glucose"]
    },
    "immune": {
      "age": 46,
      "age_gap": 1,
      "biomarkers_used": ["CRP"]
    },
    "hematologic": {
      "age": 45,
      "age_gap": 0,
      "biomarkers_used": []
    }
  }
}
```

**Notes**:
- Only biomarkers with values are included
- Missing biomarkers are padded with zeros during prediction
- Each organ requires minimum 2 biomarkers for prediction
- If insufficient data, returns chronological age as fallback

### 2. Generate Clinical Report

**Endpoint**: `POST http://localhost:5000/api/generate-report`

**Request Body**:
```json
{
  "chronological_age": 45,
  "organ_ages": {
    "liver": {
      "age": 42,
      "age_gap": -3
    },
    "kidney": {
      "age": 48,
      "age_gap": 3
    }
  },
  "biomarkers": {
    "ALT": 25,
    "AST": 28,
    "Creatinine": 0.9
  }
}
```

**Response**:
```json
{
  "success": true,
  "report": "# Executive Summary\n\nYour biological age analysis reveals...",
  "usage": {
    "input_tokens": 1234,
    "output_tokens": 2456
  }
}
```

**Error Response**:
```json
{
  "success": false,
  "error": "ANTHROPIC_API_KEY not configured"
}
```

### 3. Model Information

**Endpoint**: `GET http://localhost:5000/api/models/info`

**Response**:
```json
{
  "liver": {
    "model_type": "gradient_boosting",
    "test_mae": 12.77,
    "test_r2": 0.297,
    "biomarkers": ["ALT", "AST", "GGT", "ALP", "Bilirubin", "Albumin", "Total_Protein"],
    "loaded": true
  },
  "kidney": {
    "model_type": "gradient_boosting",
    "test_mae": 13.72,
    "test_r2": 0.199,
    "biomarkers": ["Creatinine", "eGFR", "BUN", "Urinary_Albumin", "ACR"],
    "loaded": true
  }
}
```

### 4. Health Check

**Endpoint**: `GET http://localhost:5000/health`

**Response**:
```json
{
  "status": "healthy",
  "models_loaded": ["liver", "kidney", "cardio_metabolic", "immune", "hematologic"]
}
```

## 🔌 Frontend Integration

### Calling the Prediction API

The frontend makes the prediction call in `src/App.jsx`:

```javascript
const handleCalculate = async () => {
  const response = await fetch('http://localhost:5000/api/predict', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chronological_age: parseInt(chronoAge),
      biomarkers: inputs
    })
  });
  
  const data = await response.json();
  
  // Transform API response to UI format
  const transformedResults = {};
  const organMapping = {
    'liver': 'Liver',
    'kidney': 'Kidney',
    'cardio_metabolic': 'Cardio',
    'immune': 'Immune',
    'hematologic': 'Metabolic'
  };
  
  Object.entries(data.predictions).forEach(([organ, prediction]) => {
    const displayName = organMapping[organ] || organ;
    transformedResults[displayName] = prediction.age;
  });
  
  setResults(transformedResults);
};
```

### Error Handling

The frontend includes fallback behavior:

```javascript
try {
  // Call backend API
  const response = await fetch('http://localhost:5000/api/predict', ...);
  // ... process response
} catch (error) {
  // Show error banner
  setApiError('Unable to connect to backend API');
  
  // Fallback to mock predictions
  const predictions = predictOrganAges(inputs, chronoAge);
  setResults(predictions);
}
```

## 🔐 Security Considerations

### Current Setup (Development)

- **CORS**: Allows all origins (`CORS(app)`)
- **API Key**: Stored in backend `.env` file
- **No Authentication**: Open endpoints

### Production Recommendations

1. **Restrict CORS**:
```python
from flask_cors import CORS
CORS(app, origins=["https://yourdomain.com"])
```

2. **Add Authentication**:
```python
from flask import request

@app.before_request
def authenticate():
    token = request.headers.get('Authorization')
    if not verify_token(token):
        return jsonify({'error': 'Unauthorized'}), 401
```

3. **Rate Limiting**:
```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.remote_addr)

@app.route('/api/predict', methods=['POST'])
@limiter.limit("10 per minute")
def predict_organ_ages():
    # ...
```

4. **HTTPS Only**: Deploy with SSL certificates

5. **Environment Variables**: Never expose API keys to frontend

## 🧪 Testing the API

### Using curl

**Test Prediction**:
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "chronological_age": 45,
    "biomarkers": {
      "ALT": 25,
      "AST": 28,
      "Creatinine": 0.9,
      "eGFR": 95
    }
  }'
```

**Test Health**:
```bash
curl http://localhost:5000/health
```

### Using Python

```python
import requests

response = requests.post(
    'http://localhost:5000/api/predict',
    json={
        'chronological_age': 45,
        'biomarkers': {
            'ALT': 25,
            'AST': 28,
            'Creatinine': 0.9,
            'eGFR': 95
        }
    }
)

print(response.json())
```

### Using JavaScript/Fetch

```javascript
const response = await fetch('http://localhost:5000/api/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    chronological_age: 45,
    biomarkers: {
      ALT: 25,
      AST: 28,
      Creatinine: 0.9,
      eGFR: 95
    }
  })
});

const data = await response.json();
console.log(data);
```

## 🔄 Customizing the Integration

### Change Backend URL

If deploying backend to a different server, update `src/App.jsx`:

```javascript
const API_BASE_URL = 'https://api.yourbackend.com';  // Change this

const response = await fetch(`${API_BASE_URL}/api/predict`, {
  // ...
});
```

### Add Request Timeout

```javascript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 30000);  // 30 seconds

try {
  const response = await fetch('http://localhost:5000/api/predict', {
    signal: controller.signal,
    // ... other options
  });
} catch (error) {
  if (error.name === 'AbortError') {
    console.error('Request timed out');
  }
} finally {
  clearTimeout(timeoutId);
}
```

### Add Loading States

The frontend includes loading states for better UX:

```javascript
const [loading, setLoading] = useState(false);
const [reportLoading, setReportLoading] = useState(false);

// During prediction
setLoading(true);
await fetch(...);
setLoading(false);

// During report generation
setReportLoading(true);
await fetch(...);
setReportLoading(false);
```

## 📊 Monitoring & Debugging

### Backend Logs

The Flask server logs all requests:
```
127.0.0.1 - - [23/Nov/2025 10:15:30] "POST /api/predict HTTP/1.1" 200 -
```

### Browser DevTools

1. Open DevTools (F12)
2. Go to Network tab
3. Filter by "Fetch/XHR"
4. Click on requests to see:
   - Request payload
   - Response data
   - Status codes
   - Timing information

### Common Response Codes

- **200**: Success
- **400**: Bad request (missing required fields)
- **500**: Server error (model loading issue, API key problem)
- **CORS Error**: Backend not running or CORS misconfigured

## 🚀 Performance Tips

### Backend Optimization

1. **Model Caching**: Models are loaded once at startup
2. **Feature Scaling**: Scalers pre-loaded for fast predictions
3. **Batch Predictions**: Could add endpoint for multiple patients

### Frontend Optimization

1. **Debouncing**: Wait for user to finish typing before validating
2. **Progressive Loading**: Load 3D models on demand
3. **Error Boundaries**: Catch React errors gracefully

## 💡 Advanced Usage

### Custom Report Templates

Edit the prompt in `backend/app.py`:

```python
prompt = f"""You are a medical AI assistant...

[Your custom template here]

Patient Profile:
- Age: {chrono_age}
- ...
"""
```

### Batch Processing

Add a new endpoint for multiple patients:

```python
@app.route('/api/predict-batch', methods=['POST'])
def predict_batch():
    patients = request.json.get('patients', [])
    results = []
    
    for patient in patients:
        result = predict_single(patient)
        results.append(result)
    
    return jsonify({'results': results})
```

### WebSocket for Real-Time Updates

For long-running report generation, consider using WebSockets:

```python
from flask_socketio import SocketIO

socketio = SocketIO(app, cors_allowed_origins="*")

@socketio.on('generate_report')
def handle_report_generation(data):
    # Stream report chunks as they're generated
    for chunk in generate_report_streaming(data):
        socketio.emit('report_chunk', {'chunk': chunk})
```

---

**Need more help?** Check the other documentation files or open an issue on the project repository.

