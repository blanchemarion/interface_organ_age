# Project Structure

```
interface_organ_age/
│
├── src/                          # Source code directory
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React application entry point
│   └── index.css                 # Global styles & Tailwind directives
│
├── index.html                    # HTML template
├── package.json                  # Project dependencies & scripts
├── vite.config.js               # Vite build tool configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── .eslintrc.cjs                # ESLint configuration
├── .gitignore                   # Git ignore rules
├── README.md                     # Comprehensive documentation
├── QUICK_START.md               # Quick setup guide
└── PROJECT_STRUCTURE.md         # This file

# After Installation:
node_modules/                     # Installed dependencies (after npm install)
dist/                            # Production build (after npm run build)
```

## File Descriptions

### Core Application Files

**src/App.jsx** (384 lines)
- Main React component containing the entire application
- Biomarker configuration and organ mapping
- 3D organ models and visualization logic
- Input forms and result dashboard
- Prediction algorithm (currently mock - replace with your own)

**src/main.jsx**
- ReactDOM root setup
- Imports and renders the main App component
- Wraps app in React.StrictMode

**src/index.css**
- Tailwind CSS directives (@tailwind base, components, utilities)
- Custom animations (fade-in, slide-in)
- Global styling and font configurations

### Configuration Files

**package.json**
- Project metadata
- Dependencies: React, Three.js, @react-three/fiber, @react-three/drei, lucide-react
- Dev dependencies: Vite, Tailwind, ESLint, etc.
- Scripts: dev, build, preview, lint

**vite.config.js**
- Vite development server configuration
- React plugin setup
- Port configuration (3000)
- Build output settings

**tailwind.config.js**
- Tailwind CSS theme customization
- Color extensions
- Animation configurations
- Content paths for purging

**postcss.config.js**
- PostCSS plugin configuration
- Tailwind CSS integration
- Autoprefixer for browser compatibility

**.eslintrc.cjs**
- ESLint rules for code quality
- React-specific linting rules
- React Refresh configuration

### Documentation Files

**README.md**
- Complete project documentation
- Features overview
- Installation instructions
- Usage guide
- Customization details
- Technology stack

**QUICK_START.md**
- Step-by-step setup guide
- Quick reference for common tasks
- Troubleshooting tips

**index.html**
- HTML template
- Meta tags for SEO
- Root div for React mounting
- Script tag for main.jsx

**.gitignore**
- Prevents committing node_modules, dist, and other generated files
- Editor-specific files
- Environment variables

## Key Components in App.jsx

1. **Data Configuration** (Lines 12-53)
   - `biomarkerToOrgan`: Maps 25+ biomarkers to organ systems
   - `organGroups`: Groups biomarkers by organ for UI rendering

2. **Prediction Logic** (Lines 61-73)
   - `predictOrganAges()`: Main algorithm (currently mock)
   - **TODO**: Replace with your actual calculation

3. **3D Components** (Lines 81-209)
   - `SilverMaterial`: Metallic material for organ models
   - `OrganModel`: 3D organ geometries with animations
   - `OrganScene`: Complete Canvas setup with lighting

4. **UI Components** (Lines 216-382)
   - Main App with state management
   - Input forms organized by organ system
   - Results dashboard with 3D visualizations
   - Color-coded age gap indicators

## Technology Stack Versions

- React: 18.2.0
- @react-three/fiber: 8.15.12
- @react-three/drei: 9.92.7
- Three.js: 0.160.0
- Tailwind CSS: 3.4.0
- Vite: 5.0.8
- Lucide React: 0.303.0

## Development Workflow

1. **Development**: `npm run dev` - Start dev server with hot reload
2. **Build**: `npm run build` - Create production build
3. **Preview**: `npm run preview` - Test production build locally
4. **Lint**: `npm run lint` - Check code quality

## Customization Points

1. **Prediction Algorithm**: Replace `predictOrganAges()` in App.jsx
2. **Biomarkers**: Modify `biomarkerToOrgan` object
3. **Styling**: Edit `tailwind.config.js` or `index.css`
4. **3D Models**: Customize geometries in `OrganModel` component
5. **Colors**: Adjust color coding logic in the `color` useMemo hook

## Browser Compatibility

- Modern browsers with WebGL support required for 3D rendering
- Tested on Chrome, Firefox, Safari, Edge (latest versions)
- Mobile responsive design included

