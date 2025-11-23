import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, ContactShadows, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { Activity, Shield, Heart, Zap, Droplets, ChevronRight, FileText, Loader2, X, Settings, AlertCircle } from 'lucide-react';

/**
 * CONFIGURATION & DATA MAPPING
 * ------------------------------------------------------------------
 */

const biomarkerToOrgan = {
  // Body Measurements (Required for all)
  "BMI": "Body",
  "Waist": "Body",
  
  // Liver
  "ALT": "Liver",
  "AST": "Liver",
  "GGT": "Liver",
  "ALP": "Liver",
  "Bilirubin_Total": "Liver",
  "Bilirubin_Unconjugated": "Liver",
  "Albumin": "Liver",
  "Total_Protein": "Liver",
  
  // Kidney
  "Creatinine": "Kidney",
  "BUN": "Kidney",
  "Urinary_Albumin": "Kidney",
  "Urinary_Creatinine": "Kidney",
  "Uric_Acid": "Kidney",
  
  // Cardio/Metabolic
  "SBP": "Cardio",
  "DBP": "Cardio",
  "Cholesterol": "Cardio",
  "Glucose": "Cardio",
  "HbA1c": "Cardio",
  
  // Immune
  "WBC": "Immune",
  "Lymphocyte_Percent": "Immune",
  "Monocyte_Percent": "Immune",
  "Neutrophil_Percent": "Immune",
  "Eosinophil_Percent": "Immune",
  "Basophil_Percent": "Immune",
  
  // Hematologic
  "RBC": "Metabolic",
  "Hemoglobin": "Metabolic",
  "Hematocrit": "Metabolic",
  "MCV": "Metabolic",
  "MCH": "Metabolic",
  "MCHC": "Metabolic",
  "RDW": "Metabolic",
  "Platelets": "Metabolic",
};

// Grouping for the UI
const organGroups = Object.entries(biomarkerToOrgan).reduce((acc, [marker, organ]) => {
  if (!acc[organ]) acc[organ] = [];
  acc[organ].push(marker);
  return acc;
}, {});

/**
 * PREDICTION LOGIC (PLACEHOLDER)
 * ------------------------------------------------------------------
 * TODO: Replace this function with your actual weight-based algorithm.
 * Currently, it generates a mock age based on random noise and input presence.
 */
const predictOrganAges = (inputs, chronoAge) => {
  const results = {};
  const organs = ["Liver", "Kidney", "Metabolic", "Cardio", "Immune"];
  
  organs.forEach(organ => {
    // MOCK LOGIC: Randomly add/subtract years from chronological age
    // to simulate a prediction.
    const variance = (Math.random() * 10) - 5; 
    results[organ] = Math.round(Number(chronoAge) + variance);
  });
  
  return results;
};

/**
 * 3D COMPONENTS
 * ------------------------------------------------------------------
 */

// A reusable metallic material that reflects the environment
const SilverMaterial = ({ colorShift }) => (
  <meshPhysicalMaterial 
    color={colorShift} // The base color hints at the health status
    emissive={colorShift}
    emissiveIntensity={0.2}
    metalness={0.9}
    roughness={0.1}
    clearcoat={1}
    clearcoatRoughness={0.1}
  />
);

const OrganModel = ({ type, predictedAge, chronoAge }) => {
  const mesh = useRef();
  
  // Calculate age gap for coloring
  // Negative gap (Predicted < Chrono) = Good (Green/Blue)
  // Positive gap (Predicted > Chrono) = Bad (Red/Orange)
  const gap = predictedAge - chronoAge;
  
  const color = useMemo(() => {
    if (gap <= -5) return new THREE.Color("#4ade80"); // Bright Green (Great)
    if (gap < 0) return new THREE.Color("#60a5fa"); // Blue (Good)
    if (gap === 0) return new THREE.Color("#e2e8f0"); // Silver/Neutral
    if (gap <= 5) return new THREE.Color("#facc15"); // Yellow (Warning)
    return new THREE.Color("#ef4444"); // Red (Bad)
  }, [gap]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Rotate vertical axis
    if (mesh.current) {
      mesh.current.rotation.y += 0.01;
      mesh.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
  });

  // Artsy Abstract Shapes for Organs
  const renderGeometry = () => {
    switch (type) {
      case "Liver": // Complex filtering shape (Torus Knot)
        return <torusKnotGeometry args={[1, 0.3, 128, 16]} />;
      case "Kidney": // Dual filtering units (Capsule-ish)
        return (
          <group>
             <mesh position={[-0.6, 0.2, 0]}>
                <sphereGeometry args={[0.7, 32, 32]} />
                <SilverMaterial colorShift={color} />
             </mesh>
             <mesh position={[0.6, -0.2, 0]}>
                <sphereGeometry args={[0.7, 32, 32]} />
                <SilverMaterial colorShift={color} />
             </mesh>
          </group>
        );
      case "Cardio": // Pulsing Heart abstract (Icosahedron)
        return <icosahedronGeometry args={[1.2, 0]} />;
      case "Metabolic": // Energy structure (Octahedron)
        return <octahedronGeometry args={[1.3, 0]} />;
      case "Immune": // Shielding structure (Dodecahedron)
        return <dodecahedronGeometry args={[1.2, 0]} />;
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  };

  // Special animation for Cardio (Heartbeat)
  useFrame((state) => {
    if (type === "Cardio" && mesh.current) {
      const t = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(t * 3) * 0.05;
      mesh.current.scale.setScalar(scale);
    }
  });

  if (type === "Kidney") {
    // Kidney returns a group in renderGeometry, so we wrap it differently
    return (
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <group ref={mesh}>
          {renderGeometry()}
        </group>
      </Float>
    );
  }

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={mesh}>
        {renderGeometry()}
        <SilverMaterial colorShift={color} />
      </mesh>
    </Float>
  );
};

const OrganScene = ({ type, predictedAge, chronoAge }) => {
  return (
    <div className="h-64 w-full relative rounded-2xl overflow-hidden bg-gradient-to-b from-gray-900 to-black border border-gray-800 shadow-2xl">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4f46e5" />
        {/* Spotlight helps highlight the silver contours */}
        <spotLight position={[0, 5, 0]} intensity={2} angle={0.5} penumbra={1} />
        
        <Environment preset="city" />
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

        <OrganModel type={type} predictedAge={predictedAge} chronoAge={chronoAge} />
        
        <ContactShadows opacity={0.5} scale={10} blur={2} far={4} resolution={256} color="#000000" />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
      
      {/* Overlay Info */}
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
        <h3 className="text-gray-400 text-xs tracking-[0.2em] uppercase mb-1">{type} Age</h3>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-4xl font-bold text-white font-mono">{predictedAge}</span>
          <span className="text-xs text-gray-500">years</span>
        </div>
        <div className={`text-xs mt-1 font-medium ${predictedAge < chronoAge ? 'text-green-400' : predictedAge > chronoAge ? 'text-red-400' : 'text-gray-400'}`}>
          {predictedAge < chronoAge ? `-${chronoAge - predictedAge} years younger` : predictedAge > chronoAge ? `+${predictedAge - chronoAge} years older` : 'Matches chronological age'}
        </div>
      </div>
    </div>
  );
};

/**
 * MAIN APP COMPONENT
 * ------------------------------------------------------------------
 */

const App = () => {
  const [inputs, setInputs] = useState({});
  const [chronoAge, setChronoAge] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [clinicalReport, setClinicalReport] = useState('');
  const [reportLoading, setReportLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [uploadMessage, setUploadMessage] = useState(null);

  const handleInputChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        
        // Validate the data structure
        if (data.chronological_age) {
          setChronoAge(data.chronological_age.toString());
        }
        
        if (data.biomarkers) {
          // Handle both old and new biomarker names for backwards compatibility
          const biomarkerAliases = {
            'Bilirubin': 'Bilirubin_Total',
            'Neutrophils': 'Neutrophil_Percent',
            'Lymphocytes': 'Lymphocyte_Percent',
            'Monocytes': 'Monocyte_Percent',
            'Eosinophils': 'Eosinophil_Percent',
            'Basophils': 'Basophil_Percent',
          };
          
          const mappedBiomarkers = {};
          Object.entries(data.biomarkers).forEach(([key, value]) => {
            // Use the new name if it's an alias, otherwise use the original name
            const mappedKey = biomarkerAliases[key] || key;
            mappedBiomarkers[mappedKey] = value;
          });
          
          setInputs(mappedBiomarkers);
          setUploadMessage({ type: 'success', text: `Successfully loaded ${Object.keys(mappedBiomarkers).length} biomarkers` });
        } else {
          setUploadMessage({ type: 'error', text: 'Invalid file format: missing biomarkers' });
        }
        
        // Clear message after 3 seconds
        setTimeout(() => setUploadMessage(null), 3000);
      } catch (error) {
        setUploadMessage({ type: 'error', text: 'Error parsing file: ' + error.message });
        setTimeout(() => setUploadMessage(null), 3000);
      }
    };
    
    reader.readAsText(file);
    // Reset input so same file can be uploaded again
    e.target.value = '';
  };

  const handleExportData = () => {
    const dataToExport = {
      chronological_age: parseInt(chronoAge) || 0,
      biomarkers: inputs,
      export_date: new Date().toISOString(),
      note: "BioChron Patient Data Export"
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patient-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setUploadMessage({ type: 'success', text: 'Patient data exported successfully' });
    setTimeout(() => setUploadMessage(null), 3000);
  };

  const handleCalculate = async () => {
    if (!chronoAge) {
      alert("Please enter your chronological age first.");
      return;
    }
    
    setLoading(true);
    setApiError(null);
    
    try {
      // Call backend API for predictions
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
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Transform predictions to match UI format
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
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      
    } catch (error) {
      console.error('Prediction error:', error);
      setApiError('Unable to connect to backend API. Please ensure the Python backend is running on port 5000.');
      
      // Fallback to mock predictions if backend is unavailable
      const predictions = predictOrganAges(inputs, chronoAge);
      setResults(predictions);
    } finally {
      setLoading(false);
    }
  };
  
  const handleGenerateReport = async () => {
    setReportLoading(true);
    setShowReportModal(true);
    setClinicalReport('');
    
    try {
      // Prepare organ ages data
      const organAges = {};
      const organMapping = {
        'Liver': 'liver',
        'Kidney': 'kidney',
        'Cardio': 'cardio_metabolic',
        'Immune': 'immune',
        'Metabolic': 'hematologic'
      };
      
      Object.entries(results).forEach(([displayName, age]) => {
        const apiName = organMapping[displayName] || displayName.toLowerCase();
        organAges[apiName] = {
          age: age,
          age_gap: age - parseInt(chronoAge)
        };
      });
      
      const response = await fetch('http://localhost:5000/api/generate-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chronological_age: parseInt(chronoAge),
          organ_ages: organAges,
          biomarkers: inputs
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setClinicalReport(data.report);
      } else {
        setClinicalReport('Error generating report: ' + data.error);
      }
      
    } catch (error) {
      console.error('Report generation error:', error);
      setClinicalReport('Unable to generate report. Please ensure:\n1. Python backend is running\n2. ANTHROPIC_API_KEY is configured in backend/.env file\n\nError: ' + error.message);
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.5)]">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              BIO<span className="text-indigo-500">CHRON</span>
            </span>
          </div>
          <div className="text-xs text-gray-500 tracking-widest uppercase hidden sm:block">
            Next-Gen Longevity Intelligence
          </div>
        </div>
      </header>

      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        
        {/* HERO TEXT */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
            Decode Your Biological Time.
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Input your biomarkers to visualize the aging velocity of your vital systems. 
            Take control of your longevity with precision data.
          </p>
        </div>

        {/* INPUT SECTION */}
        <div className="bg-gray-900/50 rounded-3xl p-8 border border-gray-800 backdrop-blur-sm shadow-xl">
          {/* File Import/Export Section */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex gap-3">
              <label className="cursor-pointer px-6 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:text-white transition-all text-sm flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Import Patient Data</span>
                <input 
                  type="file" 
                  accept=".json"
                  onChange={handleFileImport}
                  className="hidden"
                />
              </label>
              
              <button
                onClick={handleExportData}
                className="px-6 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-gray-300 hover:text-white transition-all text-sm flex items-center gap-2"
              >
                <ChevronRight className="w-4 h-4 rotate-90" />
                <span>Export Current Data</span>
              </button>
            </div>
          </div>

          {/* Upload Message */}
          {uploadMessage && (
            <div className={`mb-6 p-3 rounded-lg text-center text-sm ${
              uploadMessage.type === 'success' 
                ? 'bg-green-900/30 border border-green-700 text-green-300' 
                : 'bg-red-900/30 border border-red-700 text-red-300'
            }`}>
              {uploadMessage.text}
            </div>
          )}
          
          <div className="mb-8 max-w-xs mx-auto">
            <label className="block text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Chronological Age</label>
            <input 
              type="number" 
              value={chronoAge}
              onChange={(e) => setChronoAge(e.target.value)}
              className="w-full bg-black/50 border border-gray-700 rounded-xl px-4 py-3 text-2xl font-mono text-center focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder-gray-700"
              placeholder="00"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(organGroups).map(([organ, markers]) => (
              <div key={organ} className="space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-800 pb-2 mb-4">
                  {organ === 'Liver' && <Droplets className="w-4 h-4 text-cyan-400" />}
                  {organ === 'Cardio' && <Heart className="w-4 h-4 text-rose-400" />}
                  {organ === 'Immune' && <Shield className="w-4 h-4 text-emerald-400" />}
                  {organ === 'Metabolic' && <Zap className="w-4 h-4 text-amber-400" />}
                  {organ === 'Kidney' && <Activity className="w-4 h-4 text-violet-400" />}
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">{organ} Panel</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {markers.map(marker => (
                    <div key={marker} className="relative group">
                      <label className="absolute -top-2 left-2 px-1 bg-gray-900 text-[10px] text-gray-500 group-focus-within:text-indigo-400 transition-colors">
                        {marker.replace(/_/g, ' ')}
                      </label>
                      <input 
                        name={marker}
                        type="number"
                        value={inputs[marker] || ''}
                        placeholder="--"
                        onChange={handleInputChange}
                        className="w-full bg-black/30 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-indigo-500 transition-colors font-mono text-right"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button 
              onClick={handleCalculate}
              disabled={loading}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-lg rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Biomarkers...
                </>
              ) : (
                <>
                  Access to Organ Ages
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 animate-pulse"></div>
            </button>
          </div>
        </div>

        {/* RESULTS DASHBOARD */}
        {results && (
          <div id="results-section" className="mt-24 space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-2">Biological Clock Dashboard</h2>
              <p className="text-gray-400">Interactive analysis of your systemic age gap.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {Object.entries(results).map(([organ, age]) => (
                <OrganScene 
                  key={organ} 
                  type={organ} 
                  predictedAge={age} 
                  chronoAge={parseInt(chronoAge)} 
                />
              ))}
            </div>

            {/* ACTION FOOTER */}
            <div className="flex flex-col items-center justify-center pt-12 border-t border-gray-800">
              <p className="text-gray-400 mb-6 text-center max-w-lg">
                Your personalized longevity protocol is ready based on the organ age gaps identified above.
              </p>
              <button 
                onClick={handleGenerateReport}
                disabled={reportLoading}
                className="flex items-center gap-3 px-8 py-4 bg-transparent border border-gray-600 rounded-xl text-gray-300 hover:text-white hover:border-white hover:bg-white/5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {reportLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Report...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-5 h-5" />
                    <span>Generate Clinical Report</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* API Error Banner */}
        {apiError && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-yellow-900/90 border border-yellow-600 text-yellow-100 px-6 py-3 rounded-lg shadow-lg backdrop-blur-sm max-w-2xl mx-auto flex items-center gap-3 z-50">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1 text-sm">{apiError}</div>
            <button onClick={() => setApiError(null)} className="text-yellow-100 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Clinical Report Modal */}
        {showReportModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6 backdrop-fade-in">
            <div className="bg-gray-900 border border-gray-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-indigo-400" />
                  <h2 className="text-2xl font-bold text-white">Clinical Report</h2>
                </div>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-6">
                {reportLoading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-12 h-12 text-indigo-400 animate-spin mb-4" />
                    <p className="text-gray-400">Analyzing your data and generating personalized recommendations...</p>
                    <p className="text-gray-500 text-sm mt-2">This may take 10-20 seconds</p>
                  </div>
                ) : clinicalReport ? (
                  <div className="prose prose-invert max-w-none">
                    <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">
                      {clinicalReport}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400 py-12">
                    <p>No report generated yet.</p>
                  </div>
                )}
              </div>
              
              {/* Modal Footer */}
              {!reportLoading && clinicalReport && (
                <div className="p-6 border-t border-gray-800 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      const blob = new Blob([clinicalReport], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `biochron-report-${new Date().toISOString().split('T')[0]}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
                  >
                    Download Report
                  </button>
                  <button
                    onClick={() => setShowReportModal(false)}
                    className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;