"""
BioChron Organ Age Prediction API
Flask backend for loading trained models and generating organ age predictions
"""

import os
import pickle
import json
import sys
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import anthropic
from dotenv import load_dotenv
import joblib

# Import all sklearn models that might be in the pickle files
from sklearn.ensemble import GradientBoostingRegressor, HistGradientBoostingRegressor
from sklearn.linear_model import LinearRegression, ElasticNet, Ridge, Lasso
from sklearn.preprocessing import StandardScaler

# Load environment variables explicitly from backend/.env
env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=env_path, override=True)

# Verify API key is loaded
ANTHROPIC_API_KEY = os.getenv('ANTHROPIC_API_KEY')
if ANTHROPIC_API_KEY and len(ANTHROPIC_API_KEY) > 10:
    print(f"[OK] Anthropic API key loaded: {ANTHROPIC_API_KEY[:20]}...")
else:
    print("[WARNING] Anthropic API key not found in .env file")
    print(f"[INFO] Looking for .env at: {env_path}")

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Model configuration
MODELS_DIR = os.path.join(os.path.dirname(__file__), '..', 'models')

# Mapping from friendly names to NHANES codes
BIOMARKER_MAPPING = {
    # Liver markers
    'ALT': 'LBXSATSI',
    'AST': 'LBXSASSI',
    'GGT': 'LBXSGTSI',
    'ALP': 'LBXSAPSI',
    'Bilirubin_Total': 'LBXSTB',
    'Bilirubin_Unconjugated': 'LBXSBU',
    'Albumin': 'LBXSAL',
    'Total_Protein': 'LBXSTP',
    
    # Kidney markers
    'Creatinine': 'LBXSCR',
    'BUN': 'LBXSBU',
    'Urinary_Albumin': 'URXUMA',
    'Urinary_Creatinine': 'URXUCR',
    'Uric_Acid': 'LBXSUA',
    
    # Cardio/Metabolic markers
    'SBP': 'BPXSY1',
    'DBP': 'BPXDI1',
    'Cholesterol': 'LBXTC',
    'Glucose': 'LBXGLU',
    'HbA1c': 'LBXGH',
    
    # Immune markers
    'WBC': 'LBXWBCSI',
    'Lymphocyte_Percent': 'LBXLYPCT',
    'Monocyte_Percent': 'LBXMOPCT',
    'Neutrophil_Percent': 'LBXNEPCT',
    'Eosinophil_Percent': 'LBXEOPCT',
    'Basophil_Percent': 'LBXBAPCT',
    
    # Hematologic markers
    'RBC': 'LBXRBCSI',
    'Hemoglobin': 'LBXHGB',
    'Hematocrit': 'LBXHCT',
    'MCV': 'LBXMCVSI',
    'MCH': 'LBXMCHSI',
    'MCHC': 'LBXMC',
    'RDW': 'LBXRDW',
    'Platelets': 'LBXPLTSI',
    
    # Body measurements (required for all models)
    'BMI': 'BMXBMI',
    'Waist': 'BMXWAIST',
}

MODEL_CONFIG = {
    'liver': {
        'model_file': 'liver/best_model_gb.pkl',
        'scaler_file': 'scalers/liver_scaler.pkl',
        'features': ['LBXSATSI', 'LBXSASSI', 'LBXSGTSI', 'LBXSAPSI', 'LBXSBU', 'LBXSTP', 'LBXSAL', 'LBXSTB', 'AST_ALT_Ratio', 'BMXBMI']
    },
    'kidney': {
        'model_file': 'kidney/best_model_gb.pkl',
        'scaler_file': 'scalers/kidney_scaler.pkl',
        'features': ['LBXSCR', 'LBXSBU', 'URXUMA', 'URXUCR', 'LBXSUA', 'ACR', 'BUN_Cr_Ratio', 'BMXBMI']
    },
    'cardio_metabolic': {
        'model_file': 'cardio_metabolic/best_model_gb.pkl',
        'scaler_file': 'scalers/cardio_metabolic_scaler.pkl',
        'features': ['BPXSY1', 'BPXDI1', 'LBXTC', 'LBXGLU', 'LBXGH', 'BMXBMI', 'BMXWAIST']
    },
    'immune': {
        'model_file': 'immune/best_model_linear.pkl',
        'scaler_file': 'scalers/immune_scaler.pkl',
        'features': ['LBXWBCSI', 'LBXLYPCT', 'LBXMOPCT', 'LBXNEPCT', 'LBXEOPCT', 'LBXBAPCT', 'NLR', 'Abs_Lymphocyte_Count', 'Abs_Neutrophil_Count', 'BMXBMI']
    },
    'hematologic': {
        'model_file': 'hematologic/best_model_gb.pkl',
        'scaler_file': 'scalers/hematologic_scaler.pkl',
        'features': ['LBXRBCSI', 'LBXHGB', 'LBXHCT', 'LBXMCVSI', 'LBXMCHSI', 'LBXMC', 'LBXRDW', 'LBXPLTSI', 'BMXBMI']
    }
}

# Load models and scalers at startup
models = {}
scalers = {}

class CustomUnpickler(pickle.Unpickler):
    """Custom unpickler to handle models saved with incorrect module paths"""
    def find_class(self, module, name):
        # Remap module names that were saved incorrectly
        if name == 'HistGradientBoostingRegressor':
            from sklearn.ensemble import HistGradientBoostingRegressor
            return HistGradientBoostingRegressor
        elif name == 'ElasticNet':
            from sklearn.linear_model import ElasticNet
            return ElasticNet
        elif name == 'StandardScaler':
            from sklearn.preprocessing import StandardScaler
            return StandardScaler
        elif name == 'GradientBoostingRegressor':
            from sklearn.ensemble import GradientBoostingRegressor
            return GradientBoostingRegressor
        elif name == 'LinearRegression':
            from sklearn.linear_model import LinearRegression
            return LinearRegression
        elif name == 'dtype':
            import numpy
            return numpy.dtype
        # Let pickle try to find the class normally
        try:
            return super().find_class(module, name)
        except AttributeError:
            # If it fails, try importing from numpy (common for sklearn models)
            if hasattr(np, name):
                return getattr(np, name)
            raise

def load_models():
    """Load all trained models and scalers"""
    for organ, config in MODEL_CONFIG.items():
        try:
            model_path = os.path.join(MODELS_DIR, config['model_file'])
            scaler_path = os.path.join(MODELS_DIR, config['scaler_file'])
            
            # Try joblib first (common for sklearn models)
            try:
                model_data = joblib.load(model_path)
                scaler_data = joblib.load(scaler_path)
                
                # Check if model is wrapped in a dictionary
                if isinstance(model_data, dict):
                    if 'model' in model_data:
                        models[organ] = model_data['model']
                    else:
                        raise ValueError(f"Model dict doesn't have 'model' key. Keys: {model_data.keys()}")
                else:
                    models[organ] = model_data
                
                # Check if scaler is wrapped in a dictionary
                if isinstance(scaler_data, dict):
                    if 'scaler' in scaler_data:
                        scalers[organ] = scaler_data['scaler']
                    elif 'model' in scaler_data:
                        # Sometimes scalers are also under 'model' key
                        scalers[organ] = scaler_data['model']
                    else:
                        raise ValueError(f"Scaler dict doesn't have expected key. Keys: {scaler_data.keys()}")
                else:
                    scalers[organ] = scaler_data
                
                print(f"[OK] Loaded {organ} model and scaler (joblib)")
                
            except Exception as joblib_error:
                # Fall back to pickle with custom unpickler
                try:
                    with open(model_path, 'rb') as f:
                        model_data = CustomUnpickler(f).load()
                    
                    with open(scaler_path, 'rb') as f:
                        scaler_data = CustomUnpickler(f).load()
                    
                    # Extract model from dict if needed
                    if isinstance(model_data, dict) and 'model' in model_data:
                        models[organ] = model_data['model']
                    else:
                        models[organ] = model_data
                    
                    # Extract scaler from dict if needed
                    if isinstance(scaler_data, dict):
                        if 'scaler' in scaler_data:
                            scalers[organ] = scaler_data['scaler']
                        elif 'model' in scaler_data:
                            scalers[organ] = scaler_data['model']
                        else:
                            scalers[organ] = scaler_data
                    else:
                        scalers[organ] = scaler_data
                    
                    print(f"[OK] Loaded {organ} model and scaler (pickle)")
                except Exception as pickle_error:
                    raise Exception(f"Both joblib and pickle failed. Joblib: {joblib_error}, Pickle: {pickle_error}")
            
        except Exception as e:
            print(f"[ERROR] Loading {organ} model: {e}")

# Load models on startup
load_models()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'models_loaded': list(models.keys())
    })

def calculate_derived_features(biomarkers_mapped):
    """Calculate derived features from biomarkers"""
    derived = {}
    
    # AST/ALT Ratio
    if 'LBXSASSI' in biomarkers_mapped and 'LBXSATSI' in biomarkers_mapped:
        alt = biomarkers_mapped['LBXSATSI']
        ast = biomarkers_mapped['LBXSASSI']
        if alt > 0:
            derived['AST_ALT_Ratio'] = ast / alt
    
    # ACR (Albumin-to-Creatinine Ratio)
    if 'URXUMA' in biomarkers_mapped and 'URXUCR' in biomarkers_mapped:
        urinary_alb = biomarkers_mapped['URXUMA']
        urinary_cr = biomarkers_mapped['URXUCR']
        if urinary_cr > 0:
            derived['ACR'] = urinary_alb / urinary_cr
    
    # BUN/Creatinine Ratio
    if 'LBXSBU' in biomarkers_mapped and 'LBXSCR' in biomarkers_mapped:
        bun = biomarkers_mapped['LBXSBU']
        cr = biomarkers_mapped['LBXSCR']
        if cr > 0:
            derived['BUN_Cr_Ratio'] = bun / cr
    
    # NLR (Neutrophil-to-Lymphocyte Ratio)
    if 'LBXNEPCT' in biomarkers_mapped and 'LBXLYPCT' in biomarkers_mapped:
        neut = biomarkers_mapped['LBXNEPCT']
        lymp = biomarkers_mapped['LBXLYPCT']
        if lymp > 0:
            derived['NLR'] = neut / lymp
    
    # Absolute counts for immune
    if 'LBXWBCSI' in biomarkers_mapped:
        wbc = biomarkers_mapped['LBXWBCSI']
        if 'LBXLYPCT' in biomarkers_mapped:
            derived['Abs_Lymphocyte_Count'] = (wbc * biomarkers_mapped['LBXLYPCT']) / 100
        if 'LBXNEPCT' in biomarkers_mapped:
            derived['Abs_Neutrophil_Count'] = (wbc * biomarkers_mapped['LBXNEPCT']) / 100
    
    return derived

@app.route('/api/predict', methods=['POST'])
def predict_organ_ages():
    """
    Predict organ ages based on biomarker inputs
    
    Expected input:
    {
        "chronological_age": 45,
        "biomarkers": {
            "ALT": 25,
            "AST": 28,
            ...
        }
    }
    """
    try:
        data = request.get_json()
        chrono_age = data.get('chronological_age')
        biomarkers = data.get('biomarkers', {})
        
        if not chrono_age:
            return jsonify({'error': 'chronological_age is required'}), 400
        
        # Map friendly names to NHANES codes
        biomarkers_mapped = {}
        for friendly_name, value in biomarkers.items():
            if value is not None and value != '':
                nhanes_code = BIOMARKER_MAPPING.get(friendly_name, friendly_name)
                biomarkers_mapped[nhanes_code] = float(value)
        
        # Calculate derived features
        derived_features = calculate_derived_features(biomarkers_mapped)
        biomarkers_mapped.update(derived_features)
        
        predictions = {}
        
        # Predict for each organ system
        for organ, config in MODEL_CONFIG.items():
            try:
                # Extract features in the correct order
                feature_values = []
                missing_features = []
                available_features = []
                
                for feature_name in config['features']:
                    if feature_name in biomarkers_mapped:
                        feature_values.append(biomarkers_mapped[feature_name])
                        available_features.append(feature_name)
                    else:
                        # Use 0 for missing values (models trained with imputation)
                        feature_values.append(0)
                        missing_features.append(feature_name)
                
                # Check if we have enough data (at least BMI + 2 other features)
                if len(available_features) >= 3 and 'BMXBMI' in available_features:
                    # Prepare features as numpy array
                    X = np.array([feature_values])
                    
                    # Scale features
                    if organ in scalers:
                        X_scaled = scalers[organ].transform(X)
                    else:
                        X_scaled = X
                    
                    # Make prediction
                    predicted_age = models[organ].predict(X_scaled)[0]
                    
                    # Ensure prediction is reasonable
                    predicted_age = max(0, min(120, round(predicted_age)))
                    
                    predictions[organ] = {
                        'age': int(predicted_age),
                        'age_gap': int(predicted_age - chrono_age),
                        'features_used': available_features,
                        'features_missing': missing_features
                    }
                else:
                    # Fallback to chronological age if insufficient data
                    predictions[organ] = {
                        'age': int(chrono_age),
                        'age_gap': 0,
                        'features_used': available_features,
                        'note': f'Insufficient data: need BMI + at least 2 other biomarkers. Missing: {", ".join(missing_features)}'
                    }
            
            except Exception as e:
                print(f"Error predicting {organ}: {e}")
                import traceback
                traceback.print_exc()
                predictions[organ] = {
                    'age': int(chrono_age),
                    'age_gap': 0,
                    'error': str(e)
                }
        
        return jsonify({
            'chronological_age': chrono_age,
            'predictions': predictions
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate-report', methods=['POST'])
def generate_clinical_report():
    """
    Generate a clinical report using Anthropic's Claude API
    
    Expected input:
    {
        "chronological_age": 45,
        "organ_ages": {
            "liver": {"age": 42, "age_gap": -3},
            "kidney": {"age": 48, "age_gap": 3},
            ...
        },
        "biomarkers": {
            "ALT": 25,
            "AST": 28,
            ...
        }
    }
    """
    try:
        data = request.get_json()
        chrono_age = data.get('chronological_age')
        organ_ages = data.get('organ_ages', {})
        biomarkers = data.get('biomarkers', {})
        
        # Get API key from environment
        api_key = os.getenv('ANTHROPIC_API_KEY')
        if not api_key:
            return jsonify({'error': 'ANTHROPIC_API_KEY not configured'}), 500
        
        # Prepare the prompt for Claude
        prompt = f"""You are a medical AI assistant specializing in longevity and biological aging analysis. 

Generate a comprehensive clinical report based on the following organ age analysis:

**Patient Profile:**
- Chronological Age: {chrono_age} years

**Organ Age Results:**
"""
        
        # Add organ ages to prompt
        for organ, data in organ_ages.items():
            age = data.get('age')
            gap = data.get('age_gap', 0)
            status = "younger" if gap < 0 else "older" if gap > 0 else "matching chronological age"
            prompt += f"- {organ.title()}: {age} years ({abs(gap)} years {status})\n"
        
        prompt += f"""
**Biomarker Values:**
"""
        
        # Add biomarkers to prompt
        for marker, value in biomarkers.items():
            if value:
                prompt += f"- {marker.replace('_', ' ')}: {value}\n"
        
        prompt += """

Please provide a detailed clinical report with the following sections:

1. **Executive Summary**: Brief overview of the biological age analysis

2. **Organ System Analysis**: For each organ system, analyze:
   - Current biological age vs chronological age
   - Key biomarkers contributing to the assessment
   - Clinical significance of any age gaps

3. **Priority Areas**: Identify organs with concerning age acceleration (>5 years older)

4. **Personalized Recommendations**: Provide specific, actionable recommendations for:
   - Diet modifications
   - Exercise protocols
   - Lifestyle changes
   - Supplementation (if applicable)
   - Medical follow-up suggestions

5. **Timeline & Monitoring**: Suggest when to retest and what biomarkers to track

Format the report in a professional, easy-to-understand manner. Use clear headings and bullet points. Be specific and actionable, but include appropriate medical disclaimers.
"""
        
        # Call Anthropic API
        client = anthropic.Anthropic(api_key=api_key)
        
        message = client.messages.create(
            model="claude-3-haiku-20240307",
            max_tokens=3000,
            temperature=0.7,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )
        
        # Extract the report text
        report_text = message.content[0].text
        
        return jsonify({
            'success': True,
            'report': report_text,
            'usage': {
                'input_tokens': message.usage.input_tokens,
                'output_tokens': message.usage.output_tokens
            }
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/models/info', methods=['GET'])
def get_models_info():
    """Get information about loaded models"""
    info = {}
    
    # Load metrics summary
    metrics_path = os.path.join(MODELS_DIR, 'best_models_summary.json')
    try:
        with open(metrics_path, 'r') as f:
            metrics_data = json.load(f)
            best_models = metrics_data.get('best_models', {})
            
            for organ, model_info in best_models.items():
                info[organ] = {
                    'model_type': model_info.get('model_type'),
                    'test_mae': round(model_info.get('test_mae', 0), 2),
                    'test_r2': round(model_info.get('test_r2', 0), 3),
                    'biomarkers': MODEL_CONFIG.get(organ, {}).get('biomarkers', []),
                    'loaded': organ in models
                }
    except Exception as e:
        return jsonify({'error': f'Could not load model info: {e}'}), 500
    
    return jsonify(info)

if __name__ == '__main__':
    print("\n" + "="*50)
    print("BioChron Organ Age Prediction API")
    print("="*50)
    print(f"Models loaded: {len(models)}")
    print(f"Scalers loaded: {len(scalers)}")
    print("="*50 + "\n")
    
    app.run(debug=True, port=5000)

