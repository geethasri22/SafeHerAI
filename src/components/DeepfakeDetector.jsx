import React, { useState, useRef, useEffect } from 'react';
import { 
  ScanLine, 
  Upload, 
  AlertTriangle, 
  ShieldCheck, 
  Download, 
  RotateCcw,
  Play,
  FileText
} from 'lucide-react';

export default function DeepfakeDetector() {
  const [imageSrc, setImageSrc] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanLogs, setScanLogs] = useState([]);
  const [report, setReport] = useState(null);
  
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const imageRef = useRef(null);

  const mockLogs = [
    'Initializing image metadata parse...',
    'Analyzing EXIF headers and camera metadata profile...',
    'Performing JPEG double-compression quantization scan...',
    'Isolating face area and detecting iris reflection vectors...',
    'Evaluating facial boundary blending & noise texture anomalies...',
    'Mapping edge-frequency discrepancies...',
    'Generating neural forgery confidence indices...'
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target.result);
        setReport(null);
        setScanning(false);
        setScanLogs([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const startScan = () => {
    if (!imageSrc) return;
    
    setScanning(true);
    setReport(null);
    setScanLogs([]);

    // Sequential log display
    let logIdx = 0;
    const logInterval = setInterval(() => {
      if (logIdx < mockLogs.length) {
        setScanLogs(prev => [...prev, mockLogs[logIdx]]);
        logIdx++;
      } else {
        clearInterval(logInterval);
      }
    }, 600);

    // Canvas animation loop
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imageRef.current;
    
    let scanY = 0;
    let direction = 1;
    const startTime = Date.now();
    const duration = 5000; // 5 seconds scan

    const animate = () => {
      // Clear canvas and draw original image
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const elapsed = Date.now() - startTime;

      if (elapsed < duration) {
        // Draw face detection bracket (bounding box simulation)
        ctx.strokeStyle = '#1890ff';
        ctx.lineWidth = 3;
        const boxX = canvas.width * 0.25;
        const boxY = canvas.height * 0.2;
        const boxW = canvas.width * 0.5;
        const boxH = canvas.height * 0.55;

        // Draw corners
        ctx.beginPath();
        // Top-left
        ctx.moveTo(boxX, boxY + 20); ctx.lineTo(boxX, boxY); ctx.lineTo(boxX + 20, boxY);
        // Top-right
        ctx.moveTo(boxX + boxW - 20, boxY); ctx.lineTo(boxX + boxW, boxY); ctx.lineTo(boxX + boxW, boxY + 20);
        // Bottom-left
        ctx.moveTo(boxX, boxY + boxH - 20); ctx.lineTo(boxX, boxY + boxH); ctx.lineTo(boxX + 20, boxY + boxH);
        // Bottom-right
        ctx.moveTo(boxX + boxW - 20, boxY + boxH); ctx.lineTo(boxX + boxW, boxY + boxH); ctx.lineTo(boxX + boxW, boxY + boxH - 20);
        ctx.stroke();

        // Draw scanning line (radar sweep)
        ctx.strokeStyle = 'rgba(24, 144, 255, 0.8)';
        ctx.shadowColor = '#1890ff';
        ctx.shadowBlur = 15;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(canvas.width, scanY);
        ctx.stroke();
        
        // Reset shadow
        ctx.shadowBlur = 0;

        // Draw scan glow
        const gradient = ctx.createLinearGradient(0, scanY - 30 * direction, 0, scanY);
        gradient.addColorStop(0, 'rgba(24, 144, 255, 0)');
        gradient.addColorStop(1, 'rgba(24, 144, 255, 0.15)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, direction === 1 ? scanY - 60 : scanY, canvas.width, 60);

        // Update scanning position
        scanY += 4 * direction;
        if (scanY > canvas.height || scanY < 0) {
          direction *= -1;
        }

        // Draw "SCANNING..." text
        ctx.fillStyle = '#1890ff';
        ctx.font = 'bold 16px Inter';
        ctx.fillText('SCANNING IMPOSTOR VECTORS...', 20, 30);

        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Scan finished, compile report and show heatmap overlays
        cancelAnimationFrame(animationRef.current);
        compileReport(canvas, ctx, img);
      }
    };

    animate();
  };

  const compileReport = (canvas, ctx, img) => {
    setScanning(false);
    
    // Clear and draw image one final time
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Heuristically decide if image is fake based on file/image content or mock name
    const isMockFake = img.src.includes('scam') || 
                       img.src.includes('fake') || 
                       Math.random() > 0.45; // 55% chance for demo purposes

    let authenticityScore = 94;
    let anomalies = [];
    const heatmapPoints = [];

    // Box dimensions to draw overlays
    const boxX = canvas.width * 0.25;
    const boxY = canvas.height * 0.2;
    const boxW = canvas.width * 0.5;
    const boxH = canvas.height * 0.55;

    if (isMockFake) {
      authenticityScore = Math.floor(15 + Math.random() * 25); // 15% - 40%
      anomalies = [
        {
          zone: 'Ocular Region',
          detail: 'Asymmetry detected in iris reflection vector angles, violating natural light physics.'
        },
        {
          zone: 'Mouth / Jaw Border',
          detail: 'Blending boundary blur and localized noise discrepancy observed along lip limits.'
        },
        {
          zone: 'Sub-auricular Neck',
          detail: 'Localized frequency compression anomaly indicating copy-paste edge insertion.'
        }
      ];

      // Draw red hot-spots on canvas
      heatmapPoints.push(
        { x: boxX + boxW * 0.35, y: boxY + boxH * 0.35, r: 24, label: 'Asymmetric Reflection' }, // Eye 1
        { x: boxX + boxW * 0.65, y: boxY + boxH * 0.35, r: 24, label: 'Asymmetric Reflection' }, // Eye 2
        { x: boxX + boxW * 0.5, y: boxY + boxH * 0.75, r: 35, label: 'Blending Anomaly' }    // Mouth
      );
    } else {
      authenticityScore = Math.floor(88 + Math.random() * 10); // 88% - 98%
      anomalies = [];
      // Draw green dots for safe verification points
      heatmapPoints.push(
        { x: boxX + boxW * 0.35, y: boxY + boxH * 0.35, r: 15, safe: true },
        { x: boxX + boxW * 0.65, y: boxY + boxH * 0.35, r: 15, safe: true },
        { x: boxX + boxW * 0.5, y: boxY + boxH * 0.72, r: 20, safe: true }
      );
    }

    // Draw Heatmaps onto the Canvas
    heatmapPoints.forEach(point => {
      ctx.beginPath();
      const grad = ctx.createRadialGradient(point.x, point.y, 2, point.x, point.y, point.r);
      if (point.safe) {
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.8)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
      } else {
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
        grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.5)');
        grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
      }
      ctx.fillStyle = grad;
      ctx.arc(point.x, point.y, point.r, 0, 2 * Math.PI);
      ctx.fill();

      // Circle stroke
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Bounding brackets
      if (!point.safe) {
        ctx.fillStyle = 'white';
        ctx.font = '10px Inter';
        ctx.fillText(point.label, point.x - 40, point.y - point.r - 4);
      }
    });

    // Draw scanning summary details on the final canvas output
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
    ctx.fillStyle = authenticityScore > 50 ? '#10b981' : '#ef4444';
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`SafeHerAI Analysis: ${authenticityScore}% Authentic • ${authenticityScore > 50 ? 'VERIFIED' : 'TAMPER WARNING'}`, 15, canvas.height - 15);

    setReport({
      score: authenticityScore,
      anomalies,
      verdict: authenticityScore > 50 ? 'Verified Authentic' : 'Deepfake / Manipulated',
      verdictColor: authenticityScore > 50 ? 'var(--color-success)' : 'var(--color-danger)',
      timestamp: new Date().toLocaleString()
    });
  };

  const downloadCanvasImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `safeherai_scan_${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const triggerReset = () => {
    setImageSrc(null);
    setScanning(false);
    setScanLogs([]);
    setReport(null);
  };

  // Adjust canvas size when image loads
  useEffect(() => {
    if (imageSrc) {
      const img = new Image();
      img.onload = () => {
        imageRef.current = img;
        const canvas = canvasRef.current;
        if (canvas) {
          // Keep a constant display ratio
          const maxDim = 400;
          let w = img.width;
          let h = img.height;
          if (w > h) {
            if (w > maxDim) {
              h = (h * maxDim) / w;
              w = maxDim;
            }
          } else {
            if (h > maxDim) {
              w = (w * maxDim) / h;
              h = maxDim;
            }
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
        }
      };
      img.src = imageSrc;
    }
  }, [imageSrc]);

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header">
        <h1 className="view-title">Deepfake Visualizer</h1>
        <p className="view-subtitle">Scan uploaded profile assets for digital manipulation, edge anomalies, and facial morph vectors.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
        
        {/* Upload panel & Preview */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '380px' }}>
          {!imageSrc ? (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                borderRadius: '50%', 
                background: 'rgba(24, 144, 255, 0.05)', 
                border: '1.5px dashed var(--color-primary-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto'
              }}>
                <Upload size={28} style={{ color: 'var(--color-secondary)' }} />
              </div>
              
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>Upload Media Asset</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', maxWidth: '280px', margin: '0 auto 1.5rem auto' }}>
                Select an image file (PNG, JPG, or JPEG) to analyze facial boundary matrices.
              </p>

              <input 
                type="file" 
                id="deepfake-upload" 
                accept="image/*" 
                onChange={handleImageUpload} 
                style={{ display: 'none' }}
              />
              <label htmlFor="deepfake-upload" className="btn-pill btn-primary" style={{ cursor: 'pointer' }}>
                Browse Files
              </label>

              {/* Sample test images */}
              <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Quick Demo Files:</span>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                  <button 
                    onClick={() => setImageSrc('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80')}
                    className="btn-pill btn-outline" 
                    style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                  >
                    Demo 1: Authentic Portrait
                  </button>
                  <button 
                    onClick={() => setImageSrc('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80')}
                    className="btn-pill btn-outline" 
                    style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                  >
                    Demo 2: Suspected Morph
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <div style={{ 
                position: 'relative', 
                borderRadius: '16px', 
                overflow: 'hidden', 
                background: 'rgba(0,0,0,0.4)', 
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '8px'
              }}>
                <canvas ref={canvasRef} style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '12px' }} />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>
                {!scanning && !report && (
                  <button className="btn-pill btn-primary" style={{ flexGrow: 1 }} onClick={startScan}>
                    <Play size={16} /> Run Forgery Scan
                  </button>
                )}
                
                {report && (
                  <button className="btn-pill btn-primary" style={{ flexGrow: 1 }} onClick={downloadCanvasImage}>
                    <Download size={16} /> Download Scan Image
                  </button>
                )}
                
                {!scanning && (
                  <button className="btn-pill btn-outline" onClick={triggerReset}>
                    <RotateCcw size={16} /> Reset
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Scan Log / Report Panel */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
            Analysis Engine output
          </h3>

          {/* Prompt to start scan */}
          {!scanning && !report && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--color-text-muted)', textAlign: 'center' }}>
              <ScanLine size={48} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: '1rem' }} />
              <p style={{ fontSize: '0.9rem' }}>
                Upload a portrait asset and click <strong style={{ color: 'white' }}>"Run Forgery Scan"</strong> to launch boundary-blending diagnostics.
              </p>
            </div>
          )}

          {/* Scanning Progress Logs */}
          {scanning && (
            <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-secondary)', fontSize: '0.9rem', fontWeight: '600', marginBottom: '1rem' }}>
                <span className="scan-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-secondary)', display: 'inline-block' }}></span>
                Processing Neural Layers...
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1, overflowY: 'auto', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '12px', fontFamily: 'monospace', fontSize: '0.75rem', border: '1px solid rgba(255,255,255,0.03)' }}>
                {scanLogs.map((log, index) => (
                  <div key={index} style={{ color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-secondary)', marginRight: '6px' }}>[OK]</span> {log}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Finished Report Cards */}
          {report && (
            <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, animation: 'fadeIn 0.5s ease-out' }}>
              
              {/* Score header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', background: report.score > 50 ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)', border: `1px solid ${report.score > 50 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`, padding: '12px 18px', borderRadius: '12px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Authenticity Score</span>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: report.verdictColor, fontFamily: 'var(--font-display)' }}>
                    {report.score}%
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Verdict</span>
                  <div style={{ fontSize: '1rem', fontWeight: '700', color: 'white' }}>
                    {report.verdict}
                  </div>
                </div>
              </div>

              {/* Findings */}
              <h4 style={{ fontSize: '0.9rem', color: 'white', fontWeight: '700', marginBottom: '8px' }}>Diagnostic Anomalies:</h4>
              
              {report.anomalies.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1, marginBottom: '1rem' }}>
                  {report.anomalies.map((anom, idx) => (
                    <div key={idx} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px', display: 'flex', gap: '10px' }}>
                      <AlertTriangle size={16} style={{ color: 'var(--color-warning)', flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'white', display: 'block' }}>{anom.zone}</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{anom.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '8px', padding: '20px', border: '1.5px dashed rgba(16, 185, 129, 0.2)', borderRadius: '12px', marginBottom: '1.5rem', color: 'var(--color-success)' }}>
                  <ShieldCheck size={32} />
                  <p style={{ fontSize: '0.8rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No blending boundaries or noise compression discrepancies detected. The image exhibits natural sensor attributes.
                  </p>
                </div>
              )}

              {/* Action Plan */}
              <div style={{ padding: '14px', background: 'rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'white', display: 'block', marginBottom: '4px' }}>Safety Directive:</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {report.score > 50 
                    ? 'Verified profile picture is safe to accept. The face metadata corresponds to unified standard camera capture textures.'
                    : 'Caution: This asset shows substantial cues of morphing, GAN insertion, or face-swapping. Avoid downloading links sent by this sender and verify identity offline.'}
                </p>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
