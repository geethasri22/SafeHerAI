import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  Star, 
  Heart, 
  ChevronRight, 
  AlertTriangle, 
  FileText, 
  MessageSquare, 
  ScanLine, 
  UserX, 
  HelpCircle,
  TrendingUp,
  Activity,
  HeartCrack
} from 'lucide-react';

export default function Dashboard({ setActiveTab, addIncident }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedTools, setLikedTools] = useState({});

  // Categories inspired by Aspen's tab bar
  const categories = ['All', 'Detection', 'Analysis', 'Legal', 'Awareness'];

  // Safety tools mapped to categories, mimicking Aspen location cards
  const tools = [
    {
      id: 'fake-profile',
      title: 'Fake Profile Detector',
      category: 'Detection',
      desc: 'Verify the authenticity of social accounts through network ratio checking & profile analysis.',
      rating: '4.8',
      icon: <UserX size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(9, 82, 73, 0.95), rgba(13, 110, 98, 0.8))',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' // Beautiful abstract mesh
    },
    {
      id: 'deepfake',
      title: 'Deepfake visualizer',
      category: 'Detection',
      desc: 'Upload images to detect boundary blending and compression anomalies using local canvas heatmap scanning.',
      rating: '4.9',
      icon: <ScanLine size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(8, 18, 17, 0.95), rgba(24, 144, 255, 0.3))',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80' // Cyber scan abstract
    },
    {
      id: 'harassment',
      title: 'Harassment NLP Analyzer',
      category: 'Analysis',
      desc: 'Evaluate toxic comments or social messages for bullying, stalking, and harassment highlighting.',
      rating: '4.7',
      icon: <HeartCrack size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(19, 34, 37, 0.95), rgba(239, 68, 68, 0.2))',
      image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=600&q=80' // Cyber defense abstract
    },
    {
      id: 'chatbot',
      title: 'Cyber Law AI Assistant',
      category: 'Legal',
      desc: 'Instant consultation regarding Indian cyber laws, sections (IT Act 66E, 67), and actionable options.',
      rating: '4.9',
      icon: <MessageSquare size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(9, 82, 73, 0.95), rgba(212, 175, 55, 0.2))',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80' // Justice scale theme
    },
    {
      id: 'emergency',
      title: 'Evidence Reporter',
      category: 'Legal',
      desc: 'Compile reports with simulated SHA-256 screenshot verification hashes and print court layouts.',
      rating: '4.9',
      icon: <FileText size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(8, 18, 17, 0.95), rgba(16, 185, 129, 0.2))',
      image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80' // Document paper layout
    },
    {
      id: 'awareness',
      title: 'Safety Check & Hub',
      category: 'Awareness',
      desc: 'Assess your digital security profile, read safety guides, and review real-time security alerts.',
      rating: '4.6',
      icon: <HelpCircle size={20} />,
      bgGradient: 'linear-gradient(135deg, rgba(13, 110, 98, 0.95), rgba(24, 144, 255, 0.15))',
      image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=600&q=80' // Awareness desk
    }
  ];

  const handleLike = (e, id) => {
    e.stopPropagation();
    setLikedTools(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredTools = tools.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Recent cyber threat alerts (like Aspen's recommended items)
  const securityAlerts = [
    {
      title: 'Deepfake Video Impersonation Wave',
      platform: 'WhatsApp & Instagram',
      level: 'High Threat',
      date: 'Today',
      description: 'Scammers morphing video/audio messages to request cash transfers from contacts. Never send funds without vocal double-verification.'
    },
    {
      title: 'Phishing: Fake "Instagram Verification" DMs',
      platform: 'Instagram',
      level: 'Medium Threat',
      date: 'Yesterday',
      description: 'Fake accounts copying META badge icons sending warnings that your profile is violating copyright and asking you to login on external links.'
    },
    {
      title: 'Sec 66E Compliance Guidelines Updated',
      platform: 'Cyber Cell Circular',
      level: 'Regulatory Update',
      date: '3 days ago',
      description: 'Indian legal system updates standards of evidence for digital camera privacy violations. Digital reports now require cryptographic source verification.'
    }
  ];

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      {/* Top Header Section mimicking Aspen Location layout */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Device Safety Monitor
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <h1 className="view-title" style={{ margin: 0, fontSize: '2rem' }}>SafeHer Shield</h1>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid var(--color-success)', color: 'var(--color-success)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
              <ShieldCheck size={14} /> Active Protection
            </div>
          </div>
        </div>
        
        {/* Quick System Summary */}
        <div className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Security Level</span>
            <span style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--color-accent)' }}>98% Secured</span>
          </div>
          <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Threat Logs</span>
            <span style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--color-text-light)' }}>0 Active</span>
          </div>
        </div>
      </div>

      {/* Aspen Search Bar adaptation */}
      <div style={{ position: 'relative', marginBottom: '2.25rem' }}>
        <input 
          type="text" 
          placeholder="Ask SafeHer AI, search tools, or look up legal rights..." 
          className="form-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', paddingLeft: '50px', borderRadius: 'var(--radius-xl)', height: '54px', background: 'rgba(0, 0, 0, 0.35)' }}
        />
        <Search size={20} style={{ position: 'absolute', left: '18px', top: '17px', color: 'var(--color-text-muted)' }} />
      </div>

      {/* Aspen Categories tab bar */}
      <div className="category-tab-bar">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Popular Safety Tools horizontal carousel */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>Popular Security Modules</h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', cursor: 'pointer' }} onClick={() => setActiveCategory('All')}>View All</span>
      </div>

      <div className="horizontal-carousel">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool) => (
            <div 
              key={tool.id} 
              className="horizontal-carousel-item"
              onClick={() => setActiveTab(tool.id)}
            >
              <div 
                className="tool-card" 
                style={{ backgroundImage: `url(${tool.image})` }}
              >
                {/* Heart Button mimicking wishlist in Aspen */}
                <button 
                  onClick={(e) => handleLike(e, tool.id)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(18, 38, 35, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: likedTools[tool.id] ? 'var(--color-danger)' : 'white',
                    cursor: 'pointer',
                    zIndex: 10,
                    transition: 'all 0.2s'
                  }}
                >
                  <Heart size={16} fill={likedTools[tool.id] ? 'var(--color-danger)' : 'none'} />
                </button>

                <div className="tool-card-content">
                  <div className="tool-card-category">{tool.category}</div>
                  <h3 className="tool-card-title">{tool.title}</h3>
                  <p className="tool-card-desc">{tool.desc}</p>
                  
                  <div className="tool-card-meta">
                    <span className="tool-card-rating">
                      <Star size={14} fill="currentColor" /> {tool.rating} (Client Scan)
                    </span>
                    <div className="tool-card-action">
                      <ChevronRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="glass-panel" style={{ width: '100%', padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No tools found matching your request. Try another category filter!
          </div>
        )}
      </div>

      {/* Grid below Carousel (System Indicators & Threat alerts) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* System Health Indicators */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
            <Activity size={20} style={{ color: 'var(--color-secondary)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>Active Shield Health</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Local Threat database</span>
                <span style={{ color: 'var(--color-success)', fontWeight: '600' }}>Updated (100%)</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                <div style={{ height: '100%', width: '100%', background: 'var(--color-success)', borderRadius: '3px' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>NLP Toxic Lexicon Loader</span>
                <span style={{ color: 'var(--color-success)', fontWeight: '600' }}>Active (95%)</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                <div style={{ height: '100%', width: '95%', background: 'var(--color-success)', borderRadius: '3px' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Privacy Settings Integrity</span>
                <span style={{ color: 'var(--color-warning)', fontWeight: '600' }}>Warning (65%)</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                <div style={{ height: '100%', width: '65%', background: 'var(--color-warning)', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.75rem', padding: '12px 16px', background: 'rgba(245, 158, 11, 0.08)', border: '1px dashed var(--color-warning)', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <AlertTriangle size={18} style={{ color: 'var(--color-warning)', flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <span style={{ fontWeight: '700', color: 'white' }}>Audit Recommendation:</span> Run the privacy checklist in the <span style={{ color: 'var(--color-secondary)', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setActiveTab('awareness')}>Awareness Hub</span> to secure social credentials.
            </div>
          </div>
        </div>

        {/* Recommended / Threat Alerts Section */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
            <ShieldAlert size={20} style={{ color: 'var(--color-danger)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>Live Cyber-Safety Warnings</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {securityAlerts.map((alert, idx) => (
              <div key={idx} style={{ borderBottom: idx < securityAlerts.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: idx < securityAlerts.length - 1 ? '12px' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: 'white' }}>{alert.title}</h4>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    padding: '2px 8px', 
                    borderRadius: '10px',
                    fontWeight: '600',
                    background: alert.level.includes('High') ? 'rgba(239, 68, 68, 0.15)' : alert.level.includes('Medium') ? 'rgba(245, 158, 11, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                    color: alert.level.includes('High') ? 'var(--color-danger)' : alert.level.includes('Medium') ? 'var(--color-warning)' : 'var(--color-info)'
                  }}>
                    {alert.level}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', color: 'var(--color-secondary)', marginBottom: '6px' }}>
                  <span>{alert.platform}</span>
                  <span>•</span>
                  <span>{alert.date}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>{alert.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
