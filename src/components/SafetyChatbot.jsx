import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  PhoneCall, 
  Scale, 
  ArrowRight,
  ShieldAlert,
  BookOpen
} from 'lucide-react';

export default function SafetyChatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Namaste! I am your SafeHerAI Legal & Safety Companion. I can guide you on Indian Cyber Laws (IT Act 2000 & BNS) and help you form an action plan to address cyberbullying, impersonation, or privacy violations. What's on your mind?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Quick reply bubbles mimicking Aspen exploration suggestions
  const suggestions = [
    'My photos were morphed',
    'What is IT Act Sec 66E?',
    'Fake profile legal action',
    'Cyber crime helpline numbers',
    'How to report cyber stalking'
  ];

  // Law database lookup matching key terms
  const responseData = [
    {
      keys: ['morph', 'photo', 'privacy', 'camera', 'consent', '66e', 'private'],
      laws: [
        {
          act: 'Section 66E - IT Act 2000',
          title: 'Violation of Privacy',
          detail: 'Capturing, publishing, or transmitting images of private areas of any person without their consent is a serious cyber crime.',
          punishment: 'Imprisonment up to 3 years, or a fine up to ₹2 Lakh, or both.'
        },
        {
          act: 'Section 67 & 67A - IT Act 2000',
          title: 'Publishing Sexually Explicit Material',
          detail: 'Transmitting obscene or sexually explicit content electronically (including deepfake morphing of a sexual nature).',
          punishment: 'First conviction: Up to 5 years jail and ₹10 Lakh fine.'
        }
      ],
      actions: [
        'Do NOT delete the morph files yet; download them and capture full-screen screenshots.',
        'File an emergency complaint at cybercrime.gov.in under the "Women Related Crime" category.',
        'Use our "Evidence Reporter" to create a timestamped, signed PDF dossier.'
      ]
    },
    {
      keys: ['fake', 'impersonate', 'profile', 'identity', '66c', '66d', 'fake account'],
      laws: [
        {
          act: 'Section 66C - IT Act 2000',
          title: 'Identity Theft',
          detail: 'Fraudulently using another person\'s digital signature, password, or unique identity credentials (like profile picture and name).',
          punishment: 'Imprisonment up to 3 years and a fine of ₹1 Lakh.'
        },
        {
          act: 'Section 66D - IT Act 2000',
          title: 'Cheating by Impersonation',
          detail: 'Impersonating someone else using any communication device or computer resource (e.g. creating duplicate accounts to defame or scam).',
          punishment: 'Imprisonment up to 3 years and a fine of ₹1 Lakh.'
        }
      ],
      actions: [
        'Report the account directly on the social media platform (Instagram/FB/X) for impersonation.',
        'Alert your friends and followers via a post or story to ignore messages from the fake account.',
        'Take a screenshot of the fake profile showing the URL/handle and its follower list.'
      ]
    },
    {
      keys: ['stalk', 'follow', 'harass', 'bully', 'toxic', 'threat', 'ipc', 'bns', '356'],
      laws: [
        {
          act: 'BNS Section 356 (formerly IPC Section 354D)',
          title: 'Cyber Stalking',
          detail: 'Monitoring a woman\'s internet activity, social media, or electronic communication against her wishes, or sending threatening messages.',
          punishment: 'First conviction: Up to 3 years jail and fine. Subsequent: Up to 5 years.'
        }
      ],
      actions: [
        'Avoid responding to the stalker. Block them across all channels.',
        'Adjust your social media privacy settings: set profiles to Private and disable public tags.',
        'If threats of physical harm are made, immediately call the national helpline (1930).'
      ]
    },
    {
      keys: ['helpline', 'number', 'call', 'phone', 'contact', 'emergency', 'police'],
      laws: [
        {
          act: 'National Cyber Security Hotline',
          title: 'Helpline Number: 1930',
          detail: 'Instant telephone support to report cyber scams, extortion, and harassment. Monitored 24/7 by cyber authorities.',
          punishment: 'Immediate tracking of digital threats.'
        },
        {
          act: 'National Commission for Women (NCW)',
          title: 'NCW Helpline: 7827170170',
          detail: 'Dedicated cell for reporting stalking, sexual abuse, and threats targeting women.',
          punishment: 'Legal counsel and local coordination support.'
        }
      ],
      actions: [
        'Emergency Police Hotline: Dial 112',
        'National Web Portal: www.cybercrime.gov.in',
        'Childline (if applicable): Dial 1098'
      ]
    }
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setTyping(true);

    // AI response generation logic
    setTimeout(() => {
      const textLower = text.toLowerCase();
      let matchedData = null;

      // Scan our response database for keyword matches
      for (const item of responseData) {
        if (item.keys.some(k => textLower.includes(k))) {
          matchedData = item;
          break;
        }
      }

      let botMsg = {};

      if (matchedData) {
        // Compile legal cards and action blocks
        botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          isLawCard: true,
          laws: matchedData.laws,
          actions: matchedData.actions,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      } else {
        // Fallback generic response
        botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          text: "I read your message. If it involves a safety concern, impersonation, or leaked photos, try asking: 'My photos were morphed' or 'What is Section 66E?'. For numbers, type: 'helpline'. If you are in immediate danger, please dial 112 or 1930.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }

      setMessages(prev => [...prev, botMsg]);
      setTyping(false);
    }, 1200);
  };

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="view-title">Cyber Law AI Assistant</h1>
          <p className="view-subtitle">Instant legal consultation on IT Act sections, cyber crimes against women, and immediate action steps.</p>
        </div>
        
        {/* Quick Hotline Widget */}
        <div className="glass-panel" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <PhoneCall size={16} style={{ color: 'var(--color-danger)' }} />
          <div style={{ fontSize: '0.8rem' }}>
            <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Emergency Helpline</span>
            <span style={{ fontWeight: '700', color: 'white' }}>Dial 1930 / 112</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Chat Conversation Area */}
        <div className="glass-panel chat-window" style={{ background: 'rgba(18, 38, 35, 0.6)' }}>
          <div className="chat-messages">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`chat-bubble ${msg.sender}`}
              >
                {/* Regular text messages */}
                {msg.text && <p style={{ fontSize: '0.9rem' }}>{msg.text}</p>}

                {/* Structured Law response cards */}
                {msg.isLawCard && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-accent)' }}>
                      <Scale size={18} />
                      <strong style={{ fontSize: '0.95rem', fontFamily: 'var(--font-display)' }}>Statutory Legal Summary</strong>
                    </div>

                    {msg.laws.map((law, idx) => (
                      <div key={idx} style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', borderLeft: '3px solid var(--color-secondary)' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', fontWeight: '700', textTransform: 'uppercase' }}>{law.act}</span>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white', margin: '4px 0' }}>{law.title}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '8px', lineHeight: '1.4' }}>{law.detail}</p>
                        <div style={{ fontSize: '0.75rem', background: 'rgba(212,175,55,0.06)', padding: '6px 10px', borderRadius: '6px', border: '1px dashed rgba(212,175,55,0.2)', color: 'var(--color-accent-light)' }}>
                          <strong>Penalty:</strong> {law.punishment}
                        </div>
                      </div>
                    ))}

                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                      <h4 style={{ fontSize: '0.85rem', color: 'white', fontWeight: '700', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ShieldAlert size={14} style={{ color: 'var(--color-danger)' }} /> Suggested Safety Protocol:
                      </h4>
                      <ul style={{ listStyleType: 'decimal', paddingLeft: '18px', fontSize: '0.78rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {msg.actions.map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--color-text-muted)', textAlign: 'right', marginTop: '6px' }}>
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* Typing bubble */}
            {typing && (
              <div className="chat-bubble bot" style={{ display: 'flex', gap: '4px', alignItems: 'center', width: '60px' }}>
                <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-text-muted)', display: 'inline-block', animation: 'pulse-glow 1s infinite' }}></span>
                <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-text-muted)', display: 'inline-block', animation: 'pulse-glow 1s infinite 0.2s' }}></span>
                <span className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-text-muted)', display: 'inline-block', animation: 'pulse-glow 1s infinite 0.4s' }}></span>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Chat input block */}
          <div className="chat-input-area">
            <input 
              type="text" 
              className="chat-input"
              placeholder="Ask a question about IT Act laws or cyber helpline numbers..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputVal)}
            />
            <button className="btn-pill btn-primary" style={{ width: '42px', height: '42px', padding: 0, borderRadius: '50%' }} onClick={() => handleSend(inputVal)}>
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Legal Quick Links Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Suggestions block */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} style={{ color: 'var(--color-secondary)' }} /> Suggested Inquiries
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {suggestions.map((sug, idx) => (
                <button 
                  key={idx} 
                  className="menu-item-btn" 
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', padding: '10px 14px', fontSize: '0.85rem' }}
                  onClick={() => handleSend(sug)}
                >
                  <ArrowRight size={14} style={{ color: 'var(--color-secondary)' }} />
                  {sug}
                </button>
              ))}
            </div>
          </div>

          {/* Cyber Law Quick Index */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '1rem' }}>Cyber Crime Penalty Scale</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
                <span style={{ fontWeight: '600', color: 'white' }}>Identity Theft (66C)</span>
                <span style={{ color: 'var(--color-warning)' }}>Up to 3 Years jail</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
                <span style={{ fontWeight: '600', color: 'white' }}>Impersonation (66D)</span>
                <span style={{ color: 'var(--color-warning)' }}>Up to 3 Years jail</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
                <span style={{ fontWeight: '600', color: 'white' }}>Privacy Intrusion (66E)</span>
                <span style={{ color: 'var(--color-danger)' }}>Up to 3 Years / ₹2L fine</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
                <span style={{ fontWeight: '600', color: 'white' }}>Obscene Content (67)</span>
                <span style={{ color: 'var(--color-danger)' }}>Up to 5 Years / ₹10L fine</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '600', color: 'white' }}>Cyber Stalking (BNS 356)</span>
                <span style={{ color: 'var(--color-danger)' }}>Up to 3-5 Years jail</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
