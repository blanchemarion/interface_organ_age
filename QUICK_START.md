# 🚀 Quick Start Guide - BioChron

## Step-by-Step Setup

### 1. Install Dependencies
Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages:
- React & React DOM
- Three.js for 3D graphics
- React Three Fiber & Drei for 3D components
- Tailwind CSS for styling
- Lucide React for icons
- Vite for fast development

### 2. Start Development Server

```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### 3. Using the Interface

1. **Enter Your Age**: Start by entering your chronological age in the top input field
2. **Input Biomarkers**: Fill in your blood test results in the organized panels:
   - 💧 **Liver Panel**: ALT, AST, GGT, ALP, Bilirubin, Albumin, Total Protein
   - 🫀 **Cardio Panel**: LDL, HDL, Triglycerides, Cholesterol, SBP, DBP
   - 🛡️ **Immune Panel**: CRP, WBC, Neutrophils, Lymphocytes, Platelets
   - ⚡ **Metabolic Panel**: Glucose, Insulin, HbA1c, C-Peptide, HOMA-IR
   - 🔵 **Kidney Panel**: Creatinine, eGFR, BUN, Urinary Albumin, ACR
3. **Calculate**: Click "Access to Organ Ages" button
4. **View Results**: Scroll down to see interactive 3D visualizations of each organ's biological age

### 4. Understanding the Results

**Color Coding:**
- 🟢 **Green**: Organ is 5+ years younger (excellent health)
- 🔵 **Blue**: Organ is younger (good health)
- ⚪ **Silver**: Matches chronological age (neutral)
- 🟡 **Yellow**: Organ is 1-5 years older (warning)
- 🔴 **Red**: Organ is 5+ years older (needs attention)

**Interactive 3D Models:**
- Each organ system is represented by a unique abstract shape
- Models rotate and float automatically
- You can click and drag to rotate the view
- Different colors indicate the health status

## 🛠️ Customization

To integrate your own prediction algorithm, edit `src/App.jsx` and replace the `predictOrganAges` function (lines 61-73) with your actual calculation logic.

## 📦 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## ⚡ Features

- ✨ Modern, dark-themed UI with smooth animations
- 🎨 3D organ visualizations with metallic materials
- 📊 Real-time age gap calculations
- 📱 Fully responsive design
- ⚙️ Easy to customize and extend
- 🚀 Lightning-fast with Vite

## 🐛 Troubleshooting

**Port already in use?**
Edit `vite.config.js` and change the port number.

**Dependencies not installing?**
Try clearing the npm cache:
```bash
npm cache clean --force
npm install
```

**3D models not rendering?**
Make sure your browser supports WebGL. Test at: https://get.webgl.org/

## 📝 Notes

- This demo uses mock prediction data for demonstration purposes
- Replace the prediction algorithm with your validated scientific model
- All biomarker inputs are optional - the system will work with partial data
- Data is processed client-side only (no backend required for the demo)

---

Happy aging analysis! 🧬✨

