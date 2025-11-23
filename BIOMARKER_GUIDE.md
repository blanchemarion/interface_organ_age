# Biomarker Guide - Updated Field Names

## 🔄 **IMPORTANT UPDATE**

The models were trained using NHANES (National Health and Nutrition Examination Survey) data with specific biomarker codes. The application now uses these exact field names to ensure accurate predictions.

---

## ✅ **Fixed Issues**

### Previous Problem
```
Error: X has 7 features, but StandardScaler is expecting 10 features
```

### Root Cause
- Models were trained with specific NHANES codes
- Backend was using different biomarker names
- Missing required field: **BMI** (Body Mass Index)

### Solution Applied
- Updated biomarker mapping to match NHANES codes
- Added BMI as required field for all models
- Implemented derived feature calculation (AST/ALT ratio, NLR, ACR, etc.)

---

## 📋 **Required and Optional Biomarkers by Organ**

### 🏋️ **Body Measurements** (REQUIRED for all predictions)

| Field Name | Description | Typical Range | Priority |
|------------|-------------|---------------|----------|
| **BMI** | Body Mass Index (kg/m²) | 18.5-30 | **REQUIRED** |
| **Waist** | Waist circumference (cm) | 70-100 | Optional |

**⚠️ CRITICAL:** BMI is required for ALL organ predictions. Without BMI, predictions will fall back to chronological age.

---

### 🫀 **Liver Panel**

**Model expects 10 features:**

| Field Name | Description | Unit | Typical Range |
|------------|-------------|------|---------------|
| **ALT** | Alanine Aminotransferase | U/L | 7-55 |
| **AST** | Aspartate Aminotransferase | U/L | 8-48 |
| **GGT** | Gamma-Glutamyl Transferase | U/L | 8-61 |
| **ALP** | Alkaline Phosphatase | U/L | 40-129 |
| **Bilirubin_Total** | Total Bilirubin | mg/dL | 0.1-1.2 |
| **Bilirubin_Unconjugated** | Unconjugated Bilirubin | mg/dL | 0.1-0.8 |
| **Albumin** | Serum Albumin | g/dL | 3.4-5.4 |
| **Total_Protein** | Total Protein | g/dL | 6.0-8.3 |
| BMI | Body Mass Index | kg/m² | 18.5-30 |

**Derived feature (auto-calculated):**
- AST/ALT Ratio

---

### 🔵 **Kidney Panel**

**Model expects 8 features:**

| Field Name | Description | Unit | Typical Range |
|------------|-------------|------|---------------|
| **Creatinine** | Serum Creatinine | mg/dL | 0.6-1.2 |
| **BUN** | Blood Urea Nitrogen | mg/dL | 7-20 |
| **Urinary_Albumin** | Urinary Albumin | mg/L | <30 |
| **Urinary_Creatinine** | Urinary Creatinine | mg/dL | 30-300 |
| **Uric_Acid** | Serum Uric Acid | mg/dL | 3.5-7.2 |
| BMI | Body Mass Index | kg/m² | 18.5-30 |

**Derived features (auto-calculated):**
- ACR (Albumin-to-Creatinine Ratio)
- BUN/Creatinine Ratio

---

### ❤️ **Cardio/Metabolic Panel**

**Model expects 7 features:**

| Field Name | Description | Unit | Typical Range |
|------------|-------------|------|---------------|
| **SBP** | Systolic Blood Pressure | mmHg | 90-120 |
| **DBP** | Diastolic Blood Pressure | mmHg | 60-80 |
| **Cholesterol** | Total Cholesterol | mg/dL | <200 |
| **Glucose** | Fasting Glucose | mg/dL | 70-100 |
| **HbA1c** | Hemoglobin A1c | % | 4.0-5.6 |
| BMI | Body Mass Index | kg/m² | 18.5-30 |
| Waist | Waist Circumference | cm | 70-100 |

---

### 🛡️ **Immune Panel**

**Model expects 10 features:**

| Field Name | Description | Unit | Typical Range |
|------------|-------------|------|---------------|
| **WBC** | White Blood Cell Count | 10³/μL | 4.5-11.0 |
| **Lymphocyte_Percent** | Lymphocyte % | % | 20-40 |
| **Monocyte_Percent** | Monocyte % | % | 2-8 |
| **Neutrophil_Percent** | Neutrophil % | % | 40-60 |
| **Eosinophil_Percent** | Eosinophil % | % | 1-4 |
| **Basophil_Percent** | Basophil % | % | 0.5-1 |
| BMI | Body Mass Index | kg/m² | 18.5-30 |

**Derived features (auto-calculated):**
- NLR (Neutrophil-to-Lymphocyte Ratio)
- Absolute Lymphocyte Count
- Absolute Neutrophil Count

---

### 🔴 **Hematologic (Metabolic) Panel**

**Model expects 9 features:**

| Field Name | Description | Unit | Typical Range |
|------------|-------------|------|---------------|
| **RBC** | Red Blood Cell Count | 10⁶/μL | 4.5-5.5 |
| **Hemoglobin** | Hemoglobin | g/dL | 13.5-17.5 |
| **Hematocrit** | Hematocrit | % | 38-50 |
| **MCV** | Mean Corpuscular Volume | fL | 80-100 |
| **MCH** | Mean Corpuscular Hemoglobin | pg | 27-33 |
| **MCHC** | Mean Corp. Hb Concentration | g/dL | 32-36 |
| **RDW** | Red Cell Distribution Width | % | 11.5-14.5 |
| **Platelets** | Platelet Count | 10³/μL | 150-400 |
| BMI | Body Mass Index | kg/m² | 18.5-30 |

---

## 📝 **Sample Patient Data File**

### Complete Example (all biomarkers)

```json
{
  "chronological_age": 45,
  "biomarkers": {
    "BMI": 24.5,
    "Waist": 85,
    "ALT": 25,
    "AST": 28,
    "GGT": 18,
    "ALP": 75,
    "Bilirubin_Total": 0.8,
    "Bilirubin_Unconjugated": 0.3,
    "Albumin": 4.2,
    "Total_Protein": 7.0,
    "Creatinine": 0.9,
    "BUN": 15,
    "Urinary_Albumin": 20,
    "Urinary_Creatinine": 150,
    "Uric_Acid": 5.5,
    "Glucose": 92,
    "HbA1c": 5.2,
    "Cholesterol": 175,
    "SBP": 118,
    "DBP": 75,
    "WBC": 6.8,
    "Lymphocyte_Percent": 30,
    "Monocyte_Percent": 8,
    "Neutrophil_Percent": 55,
    "Eosinophil_Percent": 3,
    "Basophil_Percent": 1,
    "RBC": 4.8,
    "Hemoglobin": 14.5,
    "Hematocrit": 42,
    "MCV": 88,
    "MCH": 30,
    "MCHC": 34,
    "RDW": 13,
    "Platelets": 250
  }
}
```

### Minimal Example (minimum required)

```json
{
  "chronological_age": 45,
  "biomarkers": {
    "BMI": 24.5,
    "ALT": 25,
    "AST": 28,
    "Creatinine": 0.9,
    "BUN": 15,
    "SBP": 118,
    "DBP": 75,
    "Glucose": 92,
    "WBC": 6.8,
    "Neutrophil_Percent": 55,
    "Lymphocyte_Percent": 30,
    "RBC": 4.8,
    "Hemoglobin": 14.5,
    "Platelets": 250
  }
}
```

**Note:** With minimal data + BMI, you'll get predictions for all organs, though more complete data improves accuracy.

---

## 🔧 **How Predictions Work**

### 1. **Feature Mapping**
Frontend biomarker names → NHANES codes
```
"ALT" → "LBXSATSI"
"AST" → "LBXSASSI"
"BMI" → "BMXBMI"
```

### 2. **Derived Feature Calculation**
System automatically calculates:
- AST/ALT Ratio (from ALT + AST)
- ACR (from Urinary Albumin + Urinary Creatinine)
- BUN/Creatinine Ratio (from BUN + Creatinine)
- NLR (from Neutrophil% + Lymphocyte%)
- Absolute counts (from WBC + percentages)

### 3. **Missing Data Handling**
- Missing features filled with 0 (models trained with imputation)
- Requires BMI + at least 2 other features per organ
- Falls back to chronological age if insufficient data

### 4. **Prediction**
- Features scaled using trained StandardScaler
- Gradient Boosting or Linear model predicts age
- Result clamped to 0-120 years range

---

## ⚠️ **Common Issues & Solutions**

### Issue: "Insufficient data" message

**Cause:** Missing BMI or too few biomarkers

**Solution:**
```json
{
  "BMI": 24.5,  // MUST include this
  "ALT": 25,     // At least 2 other markers
  "AST": 28
}
```

### Issue: Predictions return chronological age

**Cause:** One of:
1. Missing BMI
2. Less than 3 total features (including BMI)
3. Backend error

**Check:**
- Browser console (F12) for errors
- Backend terminal for error messages
- Ensure BMI is included in data

### Issue: Feature count mismatch

**This should now be fixed!** But if you see it:
```
Error: X has 7 features, but StandardScaler is expecting 10
```

**Solution:** Restart backend to load updated configuration:
```powershell
# Stop backend (Ctrl+C)
python app.py
```

---

## 🧪 **Testing the Updates**

### Test 1: Use Updated Sample File

1. Import `sample-patient-data.json`
2. Verify all organs get predictions (not chronological age)
3. Check that predictions differ from chronological age

### Test 2: Minimal Data

Create a file with BMI + few biomarkers:
```json
{
  "chronological_age": 50,
  "biomarkers": {
    "BMI": 26,
    "ALT": 30,
    "AST": 32,
    "Creatinine": 1.0,
    "SBP": 130,
    "WBC": 7.5,
    "Hemoglobin": 14
  }
}
```

Should still get predictions for all organs.

### Test 3: Check Backend Logs

Look for successful predictions:
```
127.0.0.1 - - [23/Nov/2025 13:30:00] "POST /api/predict HTTP/1.1" 200 -
```

No more errors about feature counts!

---

## 📚 **Migration Guide**

### If You Have Old Data Files

**Old format (will NOT work):**
```json
{
  "Bilirubin": 0.8,
  "eGFR": 95,
  "ACR": 15
}
```

**New format (works):**
```json
{
  "BMI": 24.5,
  "Bilirubin_Total": 0.8,
  "Urinary_Albumin": 20,
  "Urinary_Creatinine": 150
}
```

**Key changes:**
1. ✅ Add BMI (required)
2. ✅ Use `Bilirubin_Total` instead of `Bilirubin`
3. ✅ Derived features (eGFR, ACR) now calculated automatically
4. ✅ Use percent values for immune cells

---

## 🎯 **Quick Reference**

### Must-Have for All Predictions
```
BMI (Body Mass Index)
```

### Recommended Minimums by Organ
- **Liver**: BMI + ALT + AST
- **Kidney**: BMI + Creatinine + BUN
- **Cardio**: BMI + SBP + DBP + Cholesterol
- **Immune**: BMI + WBC + Neutrophil% + Lymphocyte%
- **Hematologic**: BMI + RBC + Hemoglobin + Platelets

### Pro Tip
The more complete your biomarker data, the more accurate the predictions!

---

**Last Updated:** November 23, 2025  
**Status:** Biomarker mapping fixed ✅

