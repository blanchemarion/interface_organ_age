# Troubleshooting Guide

## 🔑 API Key Issues

### Problem: Anthropic API Key Not Working

**Symptoms:**
- Clinical report generation fails
- Error message: "ANTHROPIC_API_KEY not configured"
- Backend doesn't show "API key loaded" message

**Solutions:**

#### 1. Check .env File Location
The `.env` file MUST be in the `backend/` folder, not the project root:
```
interface_organ_age/
├── backend/
│   └── .env          ← File must be here!
└── .env              ← NOT here!
```

#### 2. Check .env File Content
Open `backend/.env` and verify:
```env
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

**Common mistakes:**
- ❌ Spaces around the `=` sign
- ❌ Quotes around the value: `"sk-ant-..."`
- ❌ Extra newlines or spaces
- ❌ Wrong key format (must start with `sk-ant-`)

**Correct format:**
```env
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

#### 3. Restart Backend After Editing .env
The `.env` file is only loaded on startup:
```powershell
# Stop the backend (Ctrl+C)
# Then restart
python app.py
```

You should see:
```
[OK] Anthropic API key loaded: sk-ant-api03-xxxxx...
```

#### 4. Verify API Key is Valid
- Go to: https://console.anthropic.com/settings/keys
- Check if your key is active (not expired or deleted)
- Generate a new key if needed

#### 5. Check API Credits
- Go to: https://console.anthropic.com/settings/usage
- Verify you have available credits
- Add payment method if needed

---

## 📁 File Import/Export Issues

### Problem: Cannot Import Patient Data

**Symptoms:**
- "Error parsing file" message
- No data fills in after import
- File upload button doesn't respond

**Solutions:**

#### 1. Check File Format
The file must be valid JSON with this structure:
```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "AST": 28,
    "Creatinine": 0.9
  }
}
```

#### 2. Use Sample File
Use the provided `sample-patient-data.json` as a template:
```bash
# Copy and edit
cp sample-patient-data.json my-patient-data.json
```

#### 3. Validate JSON Format
Before importing, validate your JSON:
- Visit: https://jsonlint.com/
- Paste your JSON and click "Validate"
- Fix any errors shown

#### 4. Common JSON Errors
- ❌ Missing comma between items
- ❌ Extra comma after last item
- ❌ Unquoted keys
- ❌ Single quotes instead of double quotes

**Bad:**
```json
{
  chronological_age: 45,  // Unquoted key
  'biomarkers': {  // Single quotes
    "ALT": 25,
    "AST": 28,  // Extra comma
  }
}
```

**Good:**
```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "AST": 28
  }
}
```

---

## 🔌 Backend Connection Issues

### Problem: Frontend Can't Connect to Backend

**Symptoms:**
- Yellow warning banner: "Unable to connect to backend API"
- Predictions use mock data
- Clinical report generation fails

**Solutions:**

#### 1. Verify Backend is Running
Check the backend terminal - you should see:
```
Models loaded: 5
Scalers loaded: 5
* Running on http://127.0.0.1:5000
```

#### 2. Check Port 5000
Make sure nothing else is using port 5000:
```powershell
# Windows
netstat -ano | findstr :5000

# If port is in use, kill the process or change port in backend/app.py
```

#### 3. Check Firewall
Windows Firewall might be blocking localhost:
- Go to Windows Defender Firewall
- Allow Python through the firewall

#### 4. Test Backend Directly
Open browser to: http://localhost:5000/health

You should see:
```json
{
  "status": "healthy",
  "models_loaded": ["liver", "kidney", "cardio_metabolic", "immune", "hematologic"]
}
```

#### 5. Check CORS
If using a different port, update CORS in `backend/app.py`:
```python
CORS(app, origins=["http://localhost:3000"])  # Add your frontend URL
```

---

## 🤖 Model Loading Issues

### Problem: Models Won't Load

**Symptoms:**
```
[ERROR] Loading liver model: ...
Models loaded: 0
```

**Solutions:**

#### 1. Check Models Folder Structure
Verify this structure exists:
```
interface_organ_age/
├── models/
│   ├── liver/
│   │   └── best_model_gb.pkl
│   ├── kidney/
│   │   └── best_model_gb.pkl
│   ├── cardio_metabolic/
│   │   └── best_model_gb.pkl
│   ├── immune/
│   │   └── best_model_linear.pkl
│   ├── hematologic/
│   │   └── best_model_gb.pkl
│   └── scalers/
│       ├── liver_scaler.pkl
│       ├── kidney_scaler.pkl
│       ├── cardio_metabolic_scaler.pkl
│       ├── immune_scaler.pkl
│       └── hematologic_scaler.pkl
└── backend/
    └── app.py
```

#### 2. Check Python Dependencies
Verify correct versions:
```powershell
pip list | findstr -i "scikit-learn numpy joblib"
```

Should show:
- scikit-learn: 1.7.2
- numpy: 2.3.5 or higher
- joblib: 1.3.2

#### 3. Reinstall Dependencies
```powershell
pip install --force-reinstall -r requirements.txt
```

#### 4. Check Model File Integrity
Models might be corrupted. Try:
```python
import joblib
model = joblib.load('../models/liver/best_model_gb.pkl')
print(type(model))  # Should show sklearn model type
```

---

## 🎨 Frontend Issues

### Problem: npm install Fails

**Solution:**
```bash
# Clear cache
npm cache clean --force

# Delete old files
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Problem: Frontend Won't Start

**Error:** `Port 3000 already in use`

**Solution:**
```bash
# Change port in vite.config.js
server: {
  port: 3001,  // Change to different port
}
```

### Problem: 3D Models Not Showing

**Causes:**
- Browser doesn't support WebGL
- Graphics drivers outdated
- Browser hardware acceleration disabled

**Solutions:**
1. Test WebGL: Visit https://get.webgl.org/
2. Update graphics drivers
3. Enable hardware acceleration in browser settings
4. Try a different browser (Chrome recommended)

---

## 📊 Prediction Issues

### Problem: Predictions Return Chronological Age

**Symptoms:**
- All organs show same age as chronological age
- Age gap is 0 for all organs

**Causes:**
- Insufficient biomarkers provided
- Models not loaded properly

**Solutions:**

#### 1. Check Minimum Biomarkers
Each organ needs at least 2 biomarkers:
- **Liver**: ALT, AST, GGT, ALP, Bilirubin, Albumin, Total_Protein
- **Kidney**: Creatinine, eGFR, BUN, Urinary_Albumin, ACR
- **Cardio/Metabolic**: LDL, HDL, Triglycerides, Cholesterol, SBP, DBP, Glucose, Insulin, HbA1c, C_Peptide, HOMA_IR
- **Immune**: CRP, WBC, Neutrophils, Lymphocytes, Platelets
- **Hematologic**: WBC, Neutrophils, Lymphocytes, Platelets

#### 2. Use Sample Data
Test with complete sample data from `SAMPLE_DATA.md` or `sample-patient-data.json`

#### 3. Check Backend Logs
Look for errors like:
```
Error predicting liver: 'liver'
```

This means models didn't load. Restart backend.

---

## 💾 Export Issues

### Problem: Cannot Download Reports or Data

**Symptoms:**
- Download button doesn't work
- No file appears in Downloads folder

**Solutions:**

#### 1. Check Browser Permissions
- Allow downloads from localhost
- Check if browser is blocking pop-ups

#### 2. Check Downloads Folder
File might have downloaded but with different name:
- Look for files starting with `biochron-report-` or `patient-data-`

#### 3. Try Different Browser
Some browsers handle downloads differently

---

## 🔄 General Troubleshooting Steps

### When Everything Fails:

#### 1. Complete Reset
```powershell
# Stop all servers (Ctrl+C in both terminals)

# Backend reset
cd backend
rm -rf venv
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

# Frontend reset
cd ..
rm -rf node_modules package-lock.json
npm install

# Restart both
python backend/app.py  # Terminal 1
npm run dev            # Terminal 2
```

#### 2. Check for Updates
```bash
# Update pip
python -m pip install --upgrade pip

# Update npm
npm install -g npm@latest
```

#### 3. Check System Requirements
- Windows 10/11
- Python 3.8+
- Node.js 16+
- At least 4GB RAM
- Modern browser (Chrome, Firefox, Edge)

---

## 📞 Getting Help

If issues persist:

1. **Check Browser Console** (F12):
   - Look for error messages
   - Screenshot errors for debugging

2. **Check Backend Logs**:
   - Look at terminal output
   - Copy error messages

3. **Verify Setup**:
   - Run through `COMPLETE_SETUP.md` again
   - Ensure all steps completed

4. **Test Components Separately**:
   - Test backend: http://localhost:5000/health
   - Test models: Check Models loaded: 5
   - Test frontend: Open http://localhost:3000

---

## ✅ Quick Diagnostic Checklist

Run through this checklist:

- [ ] Backend shows "Models loaded: 5"
- [ ] Backend shows "Scalers loaded: 5"
- [ ] Backend shows API key loaded (if using reports)
- [ ] Can access http://localhost:5000/health
- [ ] Frontend opens at http://localhost:3000
- [ ] No yellow warning banner on frontend
- [ ] Can enter age and biomarkers
- [ ] Can import JSON file
- [ ] Can export current data
- [ ] Predictions generate successfully
- [ ] 3D organs display correctly
- [ ] Clinical report generates (if API key set)
- [ ] Can download report

If all checks pass, your system is working correctly!

---

**Still having issues?** Review the specific section above that matches your problem.

