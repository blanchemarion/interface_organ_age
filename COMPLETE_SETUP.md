# 🚀 Complete Setup Guide - BioChron Organ Age Interface

This guide will walk you through setting up the complete application with both frontend and backend.

## 📋 What You Need

- **Node.js** 16+ and npm (for frontend)
- **Python** 3.8+ and pip (for backend)
- **Anthropic API Key** (for AI-powered reports)

## 🎯 Architecture Overview

```
┌─────────────────────┐
│   React Frontend    │  ← User Interface (Port 3000)
│   (Vite + React)    │
└──────────┬──────────┘
           │
           │ HTTP Requests
           │
┌──────────▼──────────┐
│   Flask Backend     │  ← API Server (Port 5000)
│  (Python + ML)      │
└──────────┬──────────┘
           │
           ├─────────────────┐
           │                 │
    ┌──────▼──────┐   ┌────▼─────────┐
    │  ML Models  │   │ Anthropic API│
    │   (.pkl)    │   │   (Claude)   │
    └─────────────┘   └──────────────┘
```

## 🚀 Quick Start (15 minutes)

### Part 1: Backend Setup (5-7 minutes)

#### Step 1: Create Python Virtual Environment

```bash
cd backend
python -m venv venv

# Activate it:
# Windows PowerShell:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

#### Step 2: Install Python Dependencies

```bash
pip install -r requirements.txt
```

#### Step 3: Configure Anthropic API Key

Create a file named `.env` in the `backend` folder:

```env
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
```

Get your API key from: https://console.anthropic.com/

#### Step 4: Start Backend Server

```bash
python app.py
```

✅ You should see:
```
🧬 BioChron Organ Age Prediction API
Models loaded: 5
Scalers loaded: 5
```

**Keep this terminal window open!**

### Part 2: Frontend Setup (5-8 minutes)

#### Step 1: Open New Terminal

Open a **new terminal window** (keep backend running in the first one).

Navigate to the project root:

```bash
cd ..   # If you're in backend folder
# Or open new terminal in project root
```

#### Step 2: Install Node Dependencies

```bash
npm install
```

This will take 2-3 minutes to install React, Three.js, Tailwind, and other packages.

#### Step 3: Start Frontend

```bash
npm run dev
```

✅ Your browser should automatically open to: **http://localhost:3000**

**You now have both frontend and backend running!**

## 🎉 Testing the Complete System

### Test 1: Check Backend Connection

1. Open the app in your browser (http://localhost:3000)
2. If backend is not running, you'll see a yellow warning banner at the top
3. If everything is connected, no warning appears

### Test 2: Make a Prediction

1. **Enter Age**: Type `45` in the chronological age field
2. **Enter Biomarkers**: Fill in some values (you can use sample data below)
3. **Click**: "Access to Organ Ages"
4. **View Results**: Interactive 3D organs should appear

#### Quick Test Data:
```
Age: 45
ALT: 25
AST: 28
Creatinine: 0.9
eGFR: 95
LDL: 95
HDL: 55
Glucose: 92
CRP: 1.2
```

### Test 3: Generate Clinical Report

1. After viewing results, click **"Generate Clinical Report"**
2. Wait 10-20 seconds for AI analysis
3. A modal will open with personalized recommendations
4. Download the report if desired

## 📁 Complete Project Structure

```
interface_organ_age/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Main React app
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/
│   ├── app.py               # Flask API server
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # API keys (create this)
│   └── .gitignore
│
├── models/                   # Trained ML models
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
│
└── Documentation/
    ├── README.md
    ├── COMPLETE_SETUP.md    # This file
    ├── BACKEND_SETUP.md     # Detailed backend guide
    ├── QUICK_START.md       # Frontend only guide
    └── SAMPLE_DATA.md       # Test data
```

## 🔄 Daily Workflow

### Starting the Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # Or venv\Scripts\activate on Windows
python app.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Stopping the Application

- **Frontend**: Press `Ctrl+C` in terminal 2
- **Backend**: Press `Ctrl+C` in terminal 1

## ⚙️ Configuration Options

### Change Backend Port

Edit `backend/app.py` (last line):
```python
app.run(debug=True, port=5001)  # Change to your desired port
```

Then update `src/App.jsx` to match:
```javascript
const response = await fetch('http://localhost:5001/api/predict', {
  // ...
});
```

### Change Frontend Port

Edit `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3001,  // Change to your desired port
  },
});
```

## 🐛 Troubleshooting

### Issue: Backend models not loading

**Symptoms**: `Error loading X model: [Errno 2] No such file or directory`

**Solution**: Verify folder structure:
```
interface_organ_age/
├── models/           ← Must be here
│   ├── liver/
│   ├── kidney/
│   └── ...
└── backend/
    └── app.py
```

### Issue: Frontend can't connect to backend

**Symptoms**: Yellow warning banner "Unable to connect to backend API"

**Checklist**:
1. ✓ Is backend running? Check terminal 1
2. ✓ Is it on port 5000? Check backend terminal output
3. ✓ Any firewall blocking localhost:5000?
4. ✓ Try visiting http://localhost:5000/health in browser

### Issue: Clinical reports not generating

**Symptoms**: Error message in report modal

**Checklist**:
1. ✓ Is `ANTHROPIC_API_KEY` in backend/.env?
2. ✓ Is the key valid and starts with `sk-ant-`?
3. ✓ Did you restart backend after adding .env?
4. ✓ Do you have API credits? Check https://console.anthropic.com/

### Issue: npm install fails

**Solution**:
```bash
# Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: pip install fails

**Solution**:
```bash
# Upgrade pip first
python -m pip install --upgrade pip

# Then install requirements
pip install -r requirements.txt
```

## 💡 Pro Tips

### Tip 1: Keep Both Terminals Visible

Use split terminal in VS Code or arrange terminal windows side-by-side to monitor both frontend and backend logs.

### Tip 2: Test Backend Independently

Before running frontend, test backend endpoints:
```bash
curl http://localhost:5000/health
```

### Tip 3: Use Sample Data

Copy sample data from `SAMPLE_DATA.md` to quickly test the interface without manually entering all biomarkers.

### Tip 4: Watch Browser Console

Open browser DevTools (F12) to see detailed error messages if predictions fail.

### Tip 5: Monitor API Usage

Check your Anthropic usage at: https://console.anthropic.com/settings/usage

## 📊 Feature Overview

### What Works Out of the Box

✅ **Interactive 3D Visualization**: 5 organ systems with color-coded aging status  
✅ **ML-Powered Predictions**: Uses trained Gradient Boosting and Linear models  
✅ **AI Clinical Reports**: Claude 3.5 Sonnet generates personalized recommendations  
✅ **Comprehensive Biomarkers**: 25+ biomarkers across 5 organ systems  
✅ **Responsive Design**: Works on desktop, tablet, and mobile  
✅ **Real-time Feedback**: Live error handling and status updates  
✅ **Export Reports**: Download generated clinical reports as text files  

### What You Can Customize

🔧 **Prediction Algorithm**: Models in `models/` folder - retrain with your data  
🔧 **Biomarker List**: Modify `biomarkerToOrgan` in `src/App.jsx`  
🔧 **UI Theme**: Edit `tailwind.config.js` and `src/index.css`  
🔧 **3D Models**: Customize geometries in `OrganModel` component  
🔧 **Report Template**: Adjust prompt in `backend/app.py` (line ~230)  
🔧 **Color Thresholds**: Change age gap colors in `OrganModel` (line 101-107)  

## 🚀 Deployment Considerations

### For Production

When ready to deploy:

**Backend:**
- Use Gunicorn/uWSGI instead of Flask dev server
- Implement proper authentication
- Add rate limiting
- Use environment variables for all configs
- Enable HTTPS

**Frontend:**
```bash
npm run build    # Creates production build
npm run preview  # Test production build
```

**Recommended Platforms:**
- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Heroku, Railway, or AWS EC2
- Or use Docker to containerize both

## 💰 Cost Estimate

### Development (per day)

- **Frontend**: Free (runs locally)
- **Backend**: Free (runs locally)
- **Anthropic API**: ~$0.02-0.03 per report × number of tests

### Production (monthly)

- **Frontend Hosting**: $0-10 (static hosting)
- **Backend Hosting**: $7-25 (basic tier)
- **Anthropic API**: $0.02-0.03 × number of reports generated

Example: 100 reports/month = ~$2-3 in API costs

## 📚 Learning Resources

- **React**: https://react.dev/
- **Three.js**: https://threejs.org/docs/
- **Flask**: https://flask.palletsprojects.com/
- **Anthropic API**: https://docs.anthropic.com/
- **Tailwind CSS**: https://tailwindcss.com/docs

## ✅ Setup Checklist

Before considering your setup complete, verify:

- [ ] Backend starts without errors
- [ ] All 5 models load successfully  
- [ ] Frontend opens in browser
- [ ] No yellow warning banner appears
- [ ] Can enter biomarker data
- [ ] Predictions generate and show 3D organs
- [ ] Clinical report generates successfully
- [ ] Can download report
- [ ] Browser console shows no errors

## 🎓 Next Steps

1. **Test with Real Data**: Use actual blood test results
2. **Customize UI**: Adjust colors, layouts, and branding
3. **Improve Models**: Retrain with more data if available
4. **Add Features**: User accounts, history tracking, etc.
5. **Deploy**: Make it accessible to others

## 🤝 Need Help?

- Check `BACKEND_SETUP.md` for detailed backend troubleshooting
- Review `SAMPLE_DATA.md` for test data
- Check browser console (F12) for frontend errors
- Check backend terminal for API errors

---

**Congratulations! Your BioChron Organ Age Interface is ready! 🎉**

Start by testing with sample data, then integrate your real biomarker data and prediction algorithms.

