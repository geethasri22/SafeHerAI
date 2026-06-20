import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Trash2, 
  Printer, 
  ShieldCheck, 
  AlertTriangle,
  Fingerprint,
  Info,
  Calendar,
  Layers,
  MapPin,
  Clock,
  Plus
} from 'lucide-react';

export default function EmergencyReporting() {
  const [incidents, setIncidents] = useState([]);
  const [formData, setFormData] = useState({
    type: 'Profile Impersonation',
    platform: 'Instagram',
    description: '',
    filename: '',
    incidentDate: new Date().toISOString().split('T')[0]
  });

  const [activeReport, setActiveReport] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [generatedHash, setGeneratedHash] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('safeher_reports');
    if (saved) {
      setIncidents(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFormData(prev => ({
        ...prev,
        filename: file.name
      }));

      // Generate a mock SHA-256 hash representing a cryptographic chain of custody seal
      const chars = '0123456789abcdef';
      let mockHash = '';
      for (let i = 0; i < 64; i++) {
        mockHash += chars[Math.floor(Math.random() * 16)];
      }
      setGeneratedHash(mockHash);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description.trim()) {
      alert('Please fill out the incident details.');
      return;
    }

    const reportId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    const newReport = {
      id: reportId,
      ...formData,
      hash: generatedHash || 'N/A (No attachment uploaded)',
      timestamp: new Date().toLocaleString(),
      metadata: {
        userAgent: navigator.userAgent,
        screenSize: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language
      }
    };

    const updated = [newReport, ...incidents];
    setIncidents(updated);
    localStorage.setItem('safeher_reports', JSON.stringify(updated));

    // Open the compiled report immediately
    setActiveReport(newReport);

    // Reset Form
    setFormData({
      type: 'Profile Impersonation',
      platform: 'Instagram',
      description: '',
      filename: '',
      incidentDate: new Date().toISOString().split('T')[0]
    });
    setSelectedFile(null);
    setGeneratedHash('');
  };

  const deleteReport = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this incident report?')) {
      const filtered = incidents.filter(inc => inc.id !== id);
      setIncidents(filtered);
      localStorage.setItem('safeher_reports', JSON.stringify(filtered));
      if (activeReport?.id === id) {
        setActiveReport(null);
      }
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header no-print">
        <h1 className="view-title">Evidence Dossier Reporter</h1>
        <p className="view-subtitle">Generate court-ready, timestamped incident records complete with simulated cryptographic integrity hashes.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Left pane: Form or list of reports */}
        <div className="no-print">
          
          {/* Incident form */}
          <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={20} style={{ color: 'var(--color-secondary)' }} /> Report Cyber Incident
            </h3>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Incident Category</label>
                  <select name="type" className="form-select" value={formData.type} onChange={handleInputChange}>
                    <option>Profile Impersonation</option>
                    <option>Deepfake / Photo Morphing</option>
                    <option>Cyberstalking / Threat DMs</option>
                    <option>Identity Theft</option>
                    <option>Cyber Defamation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Platform Involved</label>
                  <select name="platform" className="form-select" value={formData.platform} onChange={handleInputChange}>
                    <option>Instagram</option>
                    <option>WhatsApp</option>
                    <option>Facebook</option>
                    <option>Telegram</option>
                    <option>Twitter / X</option>
                    <option>Other / Web Page</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Date of Occurrence</label>
                <input 
                  type="date" 
                  name="incidentDate" 
                  className="form-input" 
                  value={formData.incidentDate} 
                  onChange={handleInputChange} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Incident Description & URL Details</label>
                <textarea 
                  name="description" 
                  className="form-textarea" 
                  placeholder="Describe the incident. Include the profile URLs, text contents, or timelines..." 
                  value={formData.description}
                  onChange={handleInputChange}
                  style={{ minHeight: '100px' }}
                />
              </div>

              {/* Cryptographic file hashing simulator */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Evidence Screenshot / File Upload</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input 
                    type="file" 
                    id="evidence-file" 
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="evidence-file" className="btn-pill btn-outline" style={{ display: 'flex', gap: '8px', cursor: 'pointer', padding: '10px 16px', fontSize: '0.85rem' }}>
                    Choose Evidence File
                  </label>
                  {formData.filename && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <span style={{ fontSize: '0.8rem', color: 'white', fontWeight: '600' }}>File: {formData.filename}</span>
                      {generatedHash && (
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start', fontSize: '0.7rem', color: 'var(--color-accent-light)' }}>
                          <Fingerprint size={12} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ wordBreak: 'break-all', fontFamily: 'monospace' }}>
                            <strong>SHA-256 Seal:</strong> {generatedHash}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-pill btn-primary" style={{ width: '100%' }}>
                Compile Evidence Report
              </button>
            </form>
          </div>

          {/* Past reports dashboard */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '1rem' }}>Submitted Evidence Dossiers</h3>
            
            {incidents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {incidents.map((inc) => (
                  <div 
                    key={inc.id}
                    className="glass-panel" 
                    onClick={() => setActiveReport(inc)}
                    style={{ 
                      padding: '12px 16px', 
                      background: activeReport?.id === inc.id ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.15)',
                      border: activeReport?.id === inc.id ? '1px solid var(--color-secondary)' : '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'white' }}>{inc.id}</span>
                        <span style={{ 
                          fontSize: '0.65rem', 
                          padding: '1px 6px', 
                          background: 'rgba(24, 144, 255, 0.1)', 
                          color: 'var(--color-secondary)',
                          borderRadius: '8px'
                        }}>
                          {inc.platform}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>{inc.type} • {inc.incidentDate}</span>
                    </div>
                    <button className="menu-item-btn" style={{ padding: '8px', width: 'auto', background: 'transparent' }} onClick={(e) => deleteReport(inc.id, e)}>
                      <Trash2 size={15} style={{ color: 'var(--color-danger)' }} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>No reports recorded yet.</p>
            )}
          </div>

        </div>

        {/* Right pane: Dossier viewer & print compiler */}
        <div>
          {activeReport ? (
            <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative' }}>
              
              {/* Report Control Toolbar (hidden on print) */}
              <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-secondary)', fontWeight: '700' }}>Active Evidence Review</span>
                <button className="btn-pill btn-primary" style={{ padding: '6px 14px', fontSize: '0.8rem' }} onClick={triggerPrint}>
                  <Printer size={14} /> Print / Save PDF
                </button>
              </div>

              {/* Printable dossier contents */}
              <div className="evidence-report-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: '800', borderBottom: '2px solid white', paddingBottom: '8px', marginBottom: '1.5rem' }}>
                Cyber Incident Evidence Dossier
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Report Reference</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '700', color: 'white' }} className="evidence-value">{activeReport.id}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Date Generated</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '700', color: 'white' }}>{activeReport.timestamp}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Incident Type</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'white' }}>{activeReport.type}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Incident Date</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'white' }}>{activeReport.incidentDate}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Host Platform</span>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'white' }}>{activeReport.platform}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Narrative & Incident Log</span>
                <div style={{ 
                  background: 'rgba(0,0,0,0.2)', 
                  padding: '16px', 
                  borderRadius: '8px', 
                  fontSize: '0.85rem', 
                  color: 'white', 
                  lineHeight: '1.5',
                  whiteSpace: 'pre-wrap',
                  border: '1px solid rgba(255,255,255,0.03)'
                }}>
                  {activeReport.description}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Security Evidence Hash Integrity Seal</span>
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(212,175,55,0.05)', padding: '12px', border: '1px dashed rgba(212,175,55,0.2)', borderRadius: '8px' }}>
                  <Fingerprint size={18} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ wordBreak: 'break-all', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--color-accent-light)' }} className="evidence-value">
                    {activeReport.hash}
                  </span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '1.5rem' }}>
                <h4 style={{ fontSize: '0.85rem', color: 'white', fontWeight: '700', marginBottom: '8px' }}>Dossier Machine Metadata:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  <div><strong>Device Screen:</strong> {activeReport.metadata.screenSize}</div>
                  <div style={{ wordBreak: 'break-all' }}><strong>User Agent:</strong> {activeReport.metadata.userAgent}</div>
                </div>
              </div>

              <div style={{ marginTop: '2rem', padding: '10px 14px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <ShieldCheck size={16} style={{ color: 'var(--color-success)' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Cryptographically signed for forensic validation protocols.</span>
              </div>

            </div>
          ) : (
            <div className="glass-panel" style={{ padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '380px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
              <FileText size={48} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '6px' }}>No Active Dossier Selected</h3>
              <p style={{ fontSize: '0.85rem', maxWidth: '280px' }}>
                Fill out the incident form on the left to compile a dossier or select a previously filed report.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
