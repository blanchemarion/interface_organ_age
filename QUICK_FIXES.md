# Quick Fixes - Common Issues Resolved

## ✅ Issue 1: Anthropic API Key Not Loading

### Problem
Even though the API key was in `.env`, the backend showed:
```
[WARNING] Anthropic API key not found in .env file
```

### Root Cause
The `.env` file had a **UTF-8 BOM (Byte Order Mark)** which prevented `python-dotenv` from parsing it correctly.

### Solution Applied
Recreated `.env` file without BOM using UTF-8 encoding.

### How to Fix Yourself
If you edit `.env` in the future and it stops working:

**Option 1: Use PowerShell command**
```powershell
$utf8NoBOM = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllLines("backend\.env", @("ANTHROPIC_API_KEY=your-key-here"), $utf8NoBOM)
```

**Option 2: Use Notepad++**
1. Open `.env` in Notepad++
2. Go to Encoding → Encode in UTF-8 (without BOM)
3. Save

**Option 3: Use VS Code**
1. Open `.env`
2. Click "UTF-8 with BOM" in bottom right
3. Select "UTF-8" (without BOM)
4. Save

### Verify It Works
```powershell
cd backend
python app.py
```

You should see:
```
[OK] Anthropic API key loaded: sk-ant-api03-xxxxx...
```

---

## ✅ Issue 2: File Import/Export Feature Added

### New Feature: Import Patient Data from JSON

Instead of manually filling all biomarkers, you can now:

1. **Import a JSON file** with patient data
2. **Export current data** for later use

### How to Use

#### Import Patient Data:

1. Click "Import Patient Data" button
2. Select a `.json` file with this structure:
```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "AST": 28,
    "Creatinine": 0.9,
    "eGFR": 95
  }
}
```

3. All fields will auto-fill!

#### Export Current Data:

1. Fill in age and biomarkers
2. Click "Export Current Data"
3. A JSON file downloads automatically
4. Use this file later to import the same patient

### Sample File Provided

Use `sample-patient-data.json` as a template:
```bash
# Copy the sample file
cp sample-patient-data.json my-patient.json

# Edit with your data
notepad my-patient.json

# Import it in the app
```

### Benefits

✅ **Faster data entry** - No manual typing  
✅ **Reusable** - Save patient profiles  
✅ **Shareable** - Send files to colleagues  
✅ **Backup** - Keep records of tests  
✅ **Batch processing** - Prepare multiple patients  

---

## 📁 File Format Reference

### Complete Patient Data Template

```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "AST": 28,
    "GGT": 18,
    "ALP": 75,
    "Bilirubin": 0.8,
    "Albumin": 4.2,
    "Total_Protein": 7.0,
    "Creatinine": 0.9,
    "eGFR": 95,
    "BUN": 15,
    "Urinary_Albumin": 20,
    "ACR": 15,
    "Glucose": 92,
    "Insulin": 8,
    "HbA1c": 5.2,
    "C_Peptide": 2.1,
    "HOMA_IR": 1.8,
    "LDL": 95,
    "HDL": 55,
    "Triglycerides": 110,
    "Cholesterol": 175,
    "SBP": 118,
    "DBP": 75,
    "CRP": 1.2,
    "WBC": 6.8,
    "Neutrophils": 4.2,
    "Lymphocytes": 2.1,
    "Platelets": 250
  },
  "export_date": "2025-11-23T12:00:00Z",
  "note": "Optional notes about the patient"
}
```

### Minimal Example (Only Required Fields)

```json
{
  "chronological_age": 45,
  "biomarkers": {
    "ALT": 25,
    "Creatinine": 0.9,
    "LDL": 95
  }
}
```

**Note:** You only need to include the biomarkers you have. Missing biomarkers will show as empty fields.

---

## 🚀 Complete Workflow

### 1. Prepare Patient Data

Create a JSON file for your patient:

```json
{
  "chronological_age": 52,
  "biomarkers": {
    "ALT": 35,
    "AST": 32,
    "Creatinine": 1.1,
    "eGFR": 88,
    "LDL": 125,
    "HDL": 48,
    "Glucose": 105,
    "HbA1c": 5.8,
    "CRP": 2.5
  }
}
```

Save as: `patient-john-doe.json`

### 2. Start the Application

**Terminal 1:**
```powershell
cd backend
.\venv\Scripts\Activate.ps1
python app.py
```

Wait for:
```
[OK] Anthropic API key loaded: sk-ant-api03-xxxxx...
Models loaded: 5
Scalers loaded: 5
```

**Terminal 2:**
```powershell
npm run dev
```

### 3. Import and Analyze

1. Open http://localhost:3000
2. Click "Import Patient Data"
3. Select `patient-john-doe.json`
4. Click "Access to Organ Ages"
5. View 3D predictions
6. Click "Generate Clinical Report"
7. Download the AI-generated report

### 4. Export for Records

1. Click "Export Current Data"
2. Save for patient records
3. Use for future comparisons

---

## 🎯 Quick Commands

### Create Patient File from Template
```powershell
# Copy sample
cp sample-patient-data.json patient-data.json

# Edit in VS Code
code patient-data.json

# Or edit in Notepad
notepad patient-data.json
```

### Verify .env File is Correct
```powershell
cd backend
python -c "from dotenv import load_dotenv; import os; load_dotenv('.env'); print('API Key:', 'LOADED' if os.getenv('ANTHROPIC_API_KEY') else 'NOT FOUND')"
```

Should show: `API Key: LOADED`

### Test Backend API
```powershell
# Health check
curl http://localhost:5000/health

# Model info
curl http://localhost:5000/api/models/info
```

---

## ✅ Verification Checklist

After applying these fixes, verify:

- [ ] Backend shows: `[OK] Anthropic API key loaded`
- [ ] Backend shows: `Models loaded: 5`
- [ ] Can import JSON file in frontend
- [ ] Fields auto-fill after import
- [ ] Can export current data
- [ ] Downloaded JSON file is valid
- [ ] Clinical reports generate successfully
- [ ] Reports contain AI recommendations

If all checks pass, everything is working! 🎉

---

## 📞 Still Having Issues?

If you still have problems:

1. **Check TROUBLESHOOTING.md** for detailed solutions
2. **Verify file structure** matches documentation
3. **Restart both servers** after any changes
4. **Clear browser cache** and refresh
5. **Check browser console** (F12) for errors

---

**Last Updated:** November 23, 2025  
**Status:** Both issues resolved ✅

