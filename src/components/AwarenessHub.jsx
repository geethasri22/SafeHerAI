import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckSquare, 
  ShieldAlert, 
  HelpCircle, 
  Lock, 
  CheckCircle,
  EyeOff,
  UserCheck,
  Smartphone,
  Globe
} from 'lucide-react';

export default function AwarenessHub() {
  const [checklist, setChecklist] = useState({
    profilePrivate: false,
    gpsDisabled: false,
    tfaEnabled: false,
    closeFriendsOnly: false,
    blockAppAccess: false,
    hideContactInfo: false
  });

  const toggleCheck = (key) => {
    setChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Heuristic safety rating calculation
  const totalItems = Object.keys(checklist).length;
  const checkedItems = Object.values(checklist).filter(Boolean).length;
  const safetyPercent = Math.round((checkedItems / totalItems) * 100);

  // Informational guides
  const safetyGuides = [
    {
      title: 'Combatting Social Impersonation',
      icon: <UserCheck size={20} />,
      desc: 'Verify if duplicate profiles duplicate your username or display assets. Most platforms support direct copyright or identity theft reports. Lock profiles from public search lookup.',
      steps: ['Enable Profile Lock (Facebook/Instagram)', 'Restrict photo downloads', 'Conduct periodic Google alerts of your name']
    },
    {
      title: 'Managing Location Metadata',
      icon: <MapPinIcon size={20} />,
      desc: 'Camera apps stamp location coordinates (EXIF metadata) into photos. Stalkers can harvest these files to extract address timelines.',
      steps: ['Disable GPS tags in Camera Settings', 'Strip metadata before posting', 'Post travel images after departing location']
    },
    {
      title: 'Hardening Virtual Credentials',
      icon: <Smartphone size={20} />,
      desc: 'Credential stuffing is a key breach vector. Keep authentication parameters locked using hardware keys or authenticator apps.',
      steps: ['Enable App-based 2FA (Avoid SMS)', 'Generate distinct keys for separate platforms', 'Use password management keychains']
    }
  ];

  function MapPinIcon({ size }) {
    return <Globe size={size} />;
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header">
        <h1 className="view-title">Awareness & Security Hub</h1>
        <p className="view-subtitle">Learn proactive defense mechanics, audit your account structures, and stay updated on active digital threats.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Profile Audit Checklist */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckSquare size={20} style={{ color: 'var(--color-secondary)' }} /> Safety Audit Checklist
          </h3>

          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            Complete this checkup to see your active security index score. Protect your digital footprint today!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            
            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.profilePrivate} 
                onChange={() => toggleCheck('profilePrivate')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.profilePrivate ? 'white' : 'var(--color-text-muted)' }}>
                  Set Social Profiles to Private
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Restricts direct visibility of posts to confirmed followers.</p>
              </div>
            </label>

            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.gpsDisabled} 
                onChange={() => toggleCheck('gpsDisabled')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.gpsDisabled ? 'white' : 'var(--color-text-muted)' }}>
                  Disable GPS Location Camera Tags
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Stops camera apps from sealing metadata coordinates inside images.</p>
              </div>
            </label>

            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.tfaEnabled} 
                onChange={() => toggleCheck('tfaEnabled')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.tfaEnabled ? 'white' : 'var(--color-text-muted)' }}>
                  Activate Two-Factor Authentication (2FA)
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Protects credentials from remote brute force login attempts.</p>
              </div>
            </label>

            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.closeFriendsOnly} 
                onChange={() => toggleCheck('closeFriendsOnly')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.closeFriendsOnly ? 'white' : 'var(--color-text-muted)' }}>
                  Limit Portrait Photos to "Close Friends"
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Reduces risk of photos being scraped for deepfake morph models.</p>
              </div>
            </label>

            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.blockAppAccess} 
                onChange={() => toggleCheck('blockAppAccess')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.blockAppAccess ? 'white' : 'var(--color-text-muted)' }}>
                  Block Third-Party App Integrations
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Revoke permissions for questionable online quiz or filter utilities.</p>
              </div>
            </label>

            <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={checklist.hideContactInfo} 
                onChange={() => toggleCheck('hideContactInfo')}
                style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'var(--color-secondary)' }}
              />
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: checklist.hideContactInfo ? 'white' : 'var(--color-text-muted)' }}>
                  Hide Phone/Email from Public View
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Stops automated bots harvesting bios for database scraping.</p>
              </div>
            </label>

          </div>

          {/* Audit Result Progress bar */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Digital Security Integrity</span>
              <span style={{ 
                fontWeight: '700', 
                color: safetyPercent > 80 ? 'var(--color-success)' : safetyPercent > 40 ? 'var(--color-warning)' : 'var(--color-danger)'
              }}>
                {safetyPercent}% Secured
              </span>
            </div>
            
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  height: '100%', 
                  width: `${safetyPercent}%`, 
                  background: safetyPercent > 80 ? 'var(--color-success)' : safetyPercent > 40 ? 'var(--color-warning)' : 'var(--color-danger)',
                  transition: 'width 0.4s ease-out'
                }}
              ></div>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '10px', fontStyle: 'italic' }}>
              {safetyPercent === 100 
                ? 'Excellent! Your digital footprint parameters are locked down.' 
                : 'Complete remaining settings audits to maximize shield integrity.'}
            </p>
          </div>
        </div>

        {/* Threat Guides List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={20} style={{ color: 'var(--color-secondary)' }} /> Defensive Tactics Library
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {safetyGuides.map((guide, idx) => (
                <div key={idx} style={{ borderBottom: idx < safetyGuides.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: idx < safetyGuides.length - 1 ? '1.25rem' : 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <div style={{ color: 'var(--color-secondary)' }}>{guide.icon}</div>
                    <h4 style={{ fontSize: '1rem', color: 'white', fontWeight: '600' }}>{guide.title}</h4>
                  </div>
                  
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: '1.4', marginBottom: '8px' }}>
                    {guide.desc}
                  </p>

                  <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {guide.steps.map((step, stepIdx) => (
                      <li key={stepIdx}>{step}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
