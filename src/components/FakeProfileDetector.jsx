import React, { useState } from 'react';
import { 
  UserX, 
  ShieldCheck, 
  AlertTriangle, 
  Info, 
  RotateCcw, 
  Search, 
  Users, 
  Image as ImageIcon,
  CheckCircle,
  XCircle,
  Download
} from 'lucide-react';

export default function FakeProfileDetector() {
  const [profileData, setProfileData] = useState({
    username: '',
    fullName: '',
    bio: '',
    followers: 120,
    following: 450,
    posts: 12,
    avatarUrl: ''
  });

  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [report, setReport] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const scanSteps = [
    'Parsing follower-to-following networking ratio...',
    'Analyzing bio string credibility & spam patterns...',
    'Simulating neural face-matching index (reverse-image search)...',
    'Evaluating post frequency & engagement skewness...',
    'Compiling safety rating assessment report...'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
        setProfileData(prev => ({
          ...prev,
          avatarUrl: file.name
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = () => {
    if (!profileData.username) {
      alert('Please enter a username to scan.');
      return;
    }
    
    setScanning(true);
    setScanStep(0);
    setReport(null);

    // Simulated scan sequence step-by-step
    const interval = setInterval(() => {
      setScanStep(prev => {
        if (prev < scanSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          generateReport();
          return prev;
        }
      });
    }, 1200);
  };

  const generateReport = () => {
    setScanning(false);
    
    // Heuristic calculations
    const ratio = profileData.followers > 0 ? (profileData.following / profileData.followers) : profileData.following;
    const isHighRatio = ratio > 5 && profileData.followers < 300;
    const hasEmptyBio = !profileData.bio.trim();
    const hasSpamBio = /crypto|forex|earn|money|whatsapp|deal|free|sugar/i.test(profileData.bio);
    const hasZeroPosts = parseInt(profileData.posts) === 0;
    const hasLowFollowers = parseInt(profileData.followers) < 50;

    let scorePoints = 100;
    const flags = [];

    if (isHighRatio) {
      scorePoints -= 25;
      flags.push({
        type: 'warning',
        label: 'Suspicious Follower Ratio',
        desc: `Following list is ${ratio.toFixed(1)}x larger than followers. Normal users usually have a 1:1 or 2:1 ratio.`
      });
    }

    if (hasEmptyBio) {
      scorePoints -= 15;
      flags.push({
        type: 'info',
        label: 'Empty Biography',
        desc: 'Profile lacks descriptive biography details, common in automated bots.'
      });
    } else if (hasSpamBio) {
      scorePoints -= 30;
      flags.push({
        type: 'danger',
        label: 'Commercial Spam Keywords',
        desc: 'Bio contains suspicious financial or link recruitment keywords ("earn cash", "crypto", etc.).'
      });
    }

    if (hasZeroPosts) {
      scorePoints -= 20;
      flags.push({
        type: 'warning',
        label: 'Zero Content Uploaded',
        desc: 'The profile has 0 posts. Dormant accounts are often created in bulk for automated harassment campaigns.'
      });
    }

    if (hasLowFollowers) {
      scorePoints -= 15;
      flags.push({
        type: 'warning',
        label: 'Extremely Low Network Size',
        desc: `Only ${profileData.followers} followers. Brand new accounts are commonly used to target users before being banned.`
      });
    }

    // Mock Face Match simulation
    const isMockReverseMatch = profileData.username.toLowerCase().includes('scam') || 
                               profileData.fullName.toLowerCase().includes('bot') ||
                               profileData.following > 2000;
    
    if (isMockReverseMatch) {
      scorePoints -= 40;
      flags.push({
        type: 'danger',
        label: 'Reverse Image Hit Detected',
        desc: 'Simulated AI image search matched this avatar on 3 other platforms with different usernames. High impersonation risk.'
      });
    } else {
      flags.push({
        type: 'success',
        label: 'Unique Avatar Image',
        desc: 'Simulated search found no identical face matches across public databases.'
      });
    }

    // Safety threshold
    const finalScore = Math.max(5, scorePoints);
    let rating = 'Safe';
    let ratingColor = 'var(--color-success)';

    if (finalScore < 50) {
      rating = 'High Risk';
      ratingColor = 'var(--color-danger)';
    } else if (finalScore < 75) {
      rating = 'Medium Risk';
      ratingColor = 'var(--color-warning)';
    }

    // SVG stroke calculations
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (finalScore / 100) * circumference;

    setReport({
      score: finalScore,
      rating,
      ratingColor,
      strokeDashoffset,
      circumference,
      flags,
      timestamp: new Date().toLocaleString()
    });
  };

  const resetDetector = () => {
    setProfileData({
      username: '',
      fullName: '',
      bio: '',
      followers: 120,
      following: 450,
      posts: 12,
      avatarUrl: ''
    });
    setAvatarPreview(null);
    setReport(null);
    setScanning(false);
  };

  const triggerMockAutofill = (type) => {
    if (type === 'suspicious') {
      setProfileData({
        username: 'preeti_invests_99',
        fullName: 'Preeti Sharma',
        bio: 'DM me to earn 5000 INR daily. Guaranteed returns! 💸💰 Join link below.',
        followers: 18,
        following: 1980,
        posts: 0,
        avatarUrl: 'stock_avatar.jpg'
      });
      setAvatarPreview('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80');
    } else {
      setProfileData({
        username: 'sneha_patel',
        fullName: 'Sneha Patel',
        bio: 'Developer. Lover of books and travel. Code everyday. Mumbai 📍',
        followers: 430,
        following: 380,
        posts: 42,
        avatarUrl: 'user_avatar.jpg'
      });
      setAvatarPreview('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80');
    }
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header">
        <h1 className="view-title">Fake Profile Detector</h1>
        <p className="view-subtitle">Identify suspicious activity, automated bots, and duplicate accounts with real-time heuristic scanning.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        
        {/* Form panel & Input controls */}
        {!report && !scanning && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UserX size={20} style={{ color: 'var(--color-secondary)' }} /> Profile Metrics Input
              </h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn-pill btn-outline" style={{ padding: '6px 14px', fontSize: '0.8rem' }} onClick={() => triggerMockAutofill('suspicious')}>Autofill Scam Bio</button>
                <button className="btn-pill btn-outline" style={{ padding: '6px 14px', fontSize: '0.8rem' }} onClick={() => triggerMockAutofill('safe')}>Autofill Normal Bio</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">Profile Handle / Username *</label>
                <input 
                  type="text" 
                  name="username" 
                  className="form-input" 
                  placeholder="e.g. angel_priya_44" 
                  value={profileData.username}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Display Name</label>
                <input 
                  type="text" 
                  name="fullName" 
                  className="form-input" 
                  placeholder="e.g. Priya Singh" 
                  value={profileData.fullName}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Profile Biography (Bio)</label>
              <textarea 
                name="bio" 
                className="form-textarea" 
                placeholder="Copy and paste the user's account bio here..." 
                value={profileData.bio}
                onChange={handleInputChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', margin: '1rem 0' }}>
              <div className="form-group">
                <label className="form-label">Followers</label>
                <input 
                  type="number" 
                  name="followers" 
                  className="form-input" 
                  value={profileData.followers}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Following</label>
                <input 
                  type="number" 
                  name="following" 
                  className="form-input" 
                  value={profileData.following}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Posts Count</label>
                <input 
                  type="number" 
                  name="posts" 
                  className="form-input" 
                  value={profileData.posts}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Profile Avatar upload simulator */}
            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label className="form-label">Profile Picture (For Reverse Face Search simulation)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)', border: '1.5px dashed var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <ImageIcon size={24} style={{ color: 'var(--color-text-muted)' }} />
                  )}
                </div>
                <div>
                  <input 
                    type="file" 
                    id="avatar-upload" 
                    accept="image/*" 
                    onChange={handleAvatarChange} 
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="avatar-upload" className="btn-pill btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem', cursor: 'pointer' }}>
                    Upload Photo
                  </label>
                </div>
              </div>
            </div>

            <button className="btn-pill btn-primary" style={{ width: '100%', height: '50px' }} onClick={runAnalysis}>
              Analyze Profile Legitimacy
            </button>
          </div>
        )}

        {/* Scanning Screen */}
        {scanning && (
          <div className="glass-panel scan-animation" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'rgba(24, 144, 255, 0.1)', 
                border: '2px solid var(--color-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulse-glow 1.5s infinite'
              }}>
                <Search size={36} className="scan-icon" style={{ color: 'var(--color-secondary)' }} />
              </div>
            </div>
            
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>
              Performing Profile Integrity Diagnostics...
            </h3>
            
            <div style={{ maxWidth: '400px', margin: '0 auto' }}>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ height: '100%', width: `${((scanStep + 1) / scanSteps.length) * 100}%`, background: 'var(--color-secondary)', transition: 'width 0.5s ease-out' }}></div>
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                {scanSteps[scanStep]}
              </p>
            </div>
          </div>
        )}

        {/* Report Results */}
        {report && (
          <div className="glass-panel" style={{ padding: '2rem', animation: 'fadeIn 0.5s ease-out' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>Analytical Safety Scorecard</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Scan Completed: {report.timestamp}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-pill btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={resetDetector}>
                  <RotateCcw size={16} /> Scan Another
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem', alignItems: 'center', marginBottom: '2.5rem' }}>
              {/* Radial gauge chart */}
              <div className="rating-circle-container">
                <svg className="rating-circle-svg">
                  <circle className="rating-circle-bg" cx="70" cy="70" r="60" />
                  <circle 
                    className="rating-circle-fill" 
                    cx="70" 
                    cy="70" 
                    r="60" 
                    style={{ 
                      stroke: report.ratingColor,
                      strokeDasharray: report.circumference,
                      strokeDashoffset: report.strokeDashoffset
                    }} 
                  />
                </svg>
                <div className="rating-circle-value" style={{ color: report.ratingColor }}>
                  {report.score}%
                  <span className="rating-circle-label" style={{ color: 'white', fontWeight: 'bold' }}>{report.rating}</span>
                </div>
              </div>

              {/* Account summary display */}
              <div>
                <h4 style={{ fontSize: '1.15rem', color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
                  Scanned Account: <span style={{ color: 'var(--color-secondary)' }}>@{profileData.username}</span>
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Display Name</span>
                    <span style={{ color: 'white', fontWeight: '500' }}>{profileData.fullName || 'Not specified'}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Follower / Following Ratio</span>
                    <span style={{ color: 'white', fontWeight: '500' }}>
                      {profileData.followers} / {profileData.following} 
                      ({profileData.followers > 0 ? (profileData.following / profileData.followers).toFixed(2) : profileData.following})
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Total Posts</span>
                    <span style={{ color: 'white', fontWeight: '500' }}>{profileData.posts}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist findings */}
            <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
              Checklist Safety Factors
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {report.flags.map((flag, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'flex', 
                    gap: '12px', 
                    padding: '16px', 
                    background: flag.type === 'danger' ? 'rgba(239, 68, 68, 0.06)' : flag.type === 'warning' ? 'rgba(245, 158, 11, 0.06)' : flag.type === 'success' ? 'rgba(16, 185, 129, 0.06)' : 'rgba(59, 130, 246, 0.06)',
                    border: `1px solid ${
                      flag.type === 'danger' ? 'rgba(239, 68, 68, 0.2)' : flag.type === 'warning' ? 'rgba(245, 158, 11, 0.2)' : flag.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)'
                    }`,
                    borderRadius: '12px',
                    alignItems: 'flex-start'
                  }}
                >
                  <div style={{ flexShrink: 0, marginTop: '2px' }}>
                    {flag.type === 'danger' && <XCircle size={18} style={{ color: 'var(--color-danger)' }} />}
                    {flag.type === 'warning' && <AlertTriangle size={18} style={{ color: 'var(--color-warning)' }} />}
                    {flag.type === 'success' && <CheckCircle size={18} style={{ color: 'var(--color-success)' }} />}
                    {flag.type === 'info' && <Info size={18} style={{ color: 'var(--color-info)' }} />}
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'white', marginBottom: '4px' }}>{flag.label}</h5>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>{flag.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommendations block */}
            <div style={{ marginTop: '2rem', padding: '20px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h5 style={{ fontSize: '1rem', color: 'white', marginBottom: '8px', fontWeight: '700', fontFamily: 'var(--font-display)' }}>
                Recommended Action Protocol
              </h5>
              
              {report.score < 50 ? (
                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li><strong style={{ color: 'white' }}>Block & Restrict:</strong> Instantly restrict this account from direct messaging you.</li>
                  <li><strong style={{ color: 'white' }}>Flag Profile:</strong> File an impersonation / spam complaint directly inside the host app using these logs.</li>
                  <li><strong style={{ color: 'white' }}>Preserve Screenshots:</strong> If harassment begins, use the <strong style={{ color: 'var(--color-secondary)' }}>Evidence Reporter</strong> to secure evidence.</li>
                </ul>
              ) : report.score < 75 ? (
                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li><strong style={{ color: 'white' }}>Exercise Caution:</strong> Do not share personal details, active locations, or secondary links.</li>
                  <li><strong style={{ color: 'white' }}>Validate Off-Platform:</strong> Confirm their identity through other mutual contacts or a phone call before trust.</li>
                </ul>
              ) : (
                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <li><strong style={{ color: 'white' }}>Account verified safe:</strong> Typical engagement metrics and networking connections. Feel free to interact under standard safety practices.</li>
                </ul>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
