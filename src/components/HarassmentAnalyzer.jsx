import React, { useState } from 'react';
import { 
  HeartCrack, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  FileText,
  UserX,
  Plus
} from 'lucide-react';

export default function HarassmentAnalyzer() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Localized dictionary for profiling harassment
  const lexicon = {
    threats: [
      'kill', 'murder', 'dox', 'track you', 'leak', 'expose', 'hack', 
      'find you', 'know where you live', 'beat you', 'harm', 'destroy',
      'ruin your life', 'post your photos', 'send to your parents'
    ],
    bullying: [
      'fat', 'ugly', 'stupid', 'bitch', 'whore', 'slut', 'moron', 'idiot',
      'loser', 'trash', 'useless', 'hate you', 'kill yourself', 'die',
      'shut up', 'disgusting'
    ],
    sexual: [
      'nude', 'naked', 'sex', 'boobs', 'penis', 'breasts', 'horny',
      'babe', 'sexy', 'show me', 'send pics', 'fuck', 'cum', 'ass'
    ],
    trolling: [
      'spam', 'fake', 'clown', 'ratio', 'noob', 'bot', 'stfu', 'fucker',
      'bastard', 'crap'
    ]
  };

  const clearInput = () => {
    setInputText('');
    setResult(null);
  };

  const handleAutofill = (type) => {
    if (type === 'toxic') {
      setInputText(
        "Listen to me you stupid loser. I will find where you live in Delhi and leak your morphed private photos on Instagram if you do not reply to my DMs. I know your IP and will dox you!"
      );
    } else {
      setInputText(
        "Hi Sneha, I hope you are doing well! Let me know if you would like to collaborate on the React dashboard next week. The project guidelines look great."
      );
    }
    setResult(null);
  };

  const runAnalysis = () => {
    if (!inputText.trim()) {
      alert('Please enter or paste text to analyze.');
      return;
    }

    setAnalyzing(true);
    setResult(null);

    // Simulate short processing delay
    setTimeout(() => {
      const textLower = inputText.toLowerCase();
      const detectedCategories = {
        threats: { count: 0, matched: [] },
        bullying: { count: 0, matched: [] },
        sexual: { count: 0, matched: [] },
        trolling: { count: 0, matched: [] }
      };

      let totalFlaggedWords = 0;

      // Extract matching terms
      Object.keys(lexicon).forEach(category => {
        lexicon[category].forEach(word => {
          // Use regex to match whole words or boundary substrings
          const regex = new RegExp(`\\b${word}\\b|${word}`, 'gi');
          const matches = textLower.match(regex);
          if (matches) {
            detectedCategories[category].count += matches.length;
            if (!detectedCategories[category].matched.includes(word)) {
              detectedCategories[category].matched.push(word);
            }
            totalFlaggedWords += matches.length;
          }
        });
      });

      // Severity rating calculation
      let severity = 'Safe';
      let severityColor = 'var(--color-success)';
      let severityScore = 0;

      const threatWeight = detectedCategories.threats.count * 35;
      const bullyingWeight = detectedCategories.bullying.count * 20;
      const sexualWeight = detectedCategories.sexual.count * 30;
      const trollingWeight = detectedCategories.trolling.count * 10;
      
      severityScore = Math.min(100, threatWeight + bullyingWeight + sexualWeight + trollingWeight);

      if (severityScore > 65) {
        severity = 'High Severity';
        severityColor = 'var(--color-danger)';
      } else if (severityScore > 20) {
        severity = 'Medium Severity';
        severityColor = 'var(--color-warning)';
      } else if (severityScore > 0) {
        severity = 'Low Severity';
        severityColor = 'var(--color-info)';
      }

      // Highlight keywords in the original text display
      let highlightedText = inputText;
      const allMatchedKeywords = [
        ...detectedCategories.threats.matched,
        ...detectedCategories.bullying.matched,
        ...detectedCategories.sexual.matched,
        ...detectedCategories.trolling.matched
      ];

      // Sort keywords by length descending to prevent shorter sub-words breaking longer highlights
      allMatchedKeywords.sort((a, b) => b.length - a.length);

      allMatchedKeywords.forEach(keyword => {
        const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
        highlightedText = highlightedText.replace(
          regex, 
          `<span style="background: rgba(239, 68, 68, 0.25); border-bottom: 2px solid var(--color-danger); color: white; padding: 0 4px; font-weight: 600; border-radius: 4px;">$1</span>`
        );
      });

      setResult({
        score: severityScore,
        severity,
        severityColor,
        categories: detectedCategories,
        totalFlags: totalFlaggedWords,
        highlightedText,
        timestamp: new Date().toLocaleString()
      });
      setAnalyzing(false);
    }, 1000);
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div className="view-header">
        <h1 className="view-title">Harassment NLP Analyzer</h1>
        <p className="view-subtitle">Evaluate social media remarks, DMs, or comments for targeted harassment patterns and index threat gravity.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        
        {/* Workspace Inputs */}
        {!result && !analyzing && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '10px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HeartCrack size={20} style={{ color: 'var(--color-secondary)' }} /> Comments & Messages Input
              </h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn-pill btn-outline" style={{ padding: '6px 14px', fontSize: '0.8rem' }} onClick={() => handleAutofill('toxic')}>Autofill Abusive Threat</button>
                <button className="btn-pill btn-outline" style={{ padding: '6px 14px', fontSize: '0.8rem' }} onClick={() => handleAutofill('safe')}>Autofill Friendly Msg</button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Paste Social Message/Comment Here *</label>
              <textarea 
                className="form-textarea" 
                placeholder="Paste the suspicious content, social comment, or direct message string here to trigger analysis..." 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{ minHeight: '160px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-pill btn-primary" style={{ flexGrow: 1, height: '48px' }} onClick={runAnalysis}>
                Scan Message Toxicity
              </button>
              <button className="btn-pill btn-outline" onClick={clearInput}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Loading display */}
        {analyzing && (
          <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <div className="brand-icon" style={{ animation: 'pulse-glow 1.2s infinite', width: '60px', height: '60px' }}>
                <HeartCrack size={24} />
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '6px' }}>Running Lexical Classification...</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Scanning toxic dictionaries & syntactic patterns...</p>
          </div>
        )}

        {/* Results Screen */}
        {result && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>Toxicity Diagnostics</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Analyzed: {result.timestamp}</span>
              </div>
              <button className="btn-pill btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={clearInput}>
                <RotateCcw size={16} /> Analyze New Text
              </button>
            </div>

            {/* Severity Meter row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center', marginBottom: '2.5rem' }}>
              
              {/* Graphic Severity Indicator */}
              <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Threat Severity Score</span>
                <div style={{ fontSize: '3rem', fontWeight: '800', color: result.severityColor, margin: '8px 0', fontFamily: 'var(--font-display)' }}>
                  {result.score}%
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: '700', color: result.severityColor }}>
                  {result.severity === 'Safe' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />} {result.severity}
                </div>
              </div>

              {/* Classification Category Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'white', fontWeight: '600', marginBottom: '4px' }}>Harassment Vector Index:</h4>
                
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Threats & Doxing</span>
                    <span style={{ color: result.categories.threats.count > 0 ? 'var(--color-danger)' : 'white' }}>{result.categories.threats.count} hits</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, result.categories.threats.count * 30)}%`, background: 'var(--color-danger)', borderRadius: '3px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Cyberbullying & Insults</span>
                    <span style={{ color: result.categories.bullying.count > 0 ? 'var(--color-warning)' : 'white' }}>{result.categories.bullying.count} hits</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, result.categories.bullying.count * 30)}%`, background: 'var(--color-warning)', borderRadius: '3px' }}></div>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Inappropriate Sexual Solicitation</span>
                    <span style={{ color: result.categories.sexual.count > 0 ? 'var(--color-danger)' : 'white' }}>{result.categories.sexual.count} hits</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, result.categories.sexual.count * 30)}%`, background: 'var(--color-danger)', borderRadius: '3px' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlighted text pane */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Highlighted Text Markups:</h4>
              <div 
                style={{ 
                  padding: '20px', 
                  background: 'rgba(0,0,0,0.3)', 
                  border: '1px solid rgba(255,255,255,0.06)', 
                  borderRadius: '16px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  lineHeight: '1.7',
                  whiteSpace: 'pre-wrap',
                  color: '#e5e7eb'
                }}
                dangerouslySetInnerHTML={{ __html: result.highlightedText }}
              />
            </div>

            {/* Legal / Action Directives */}
            <div style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h5 style={{ fontSize: '1.05rem', color: 'white', marginBottom: '12px', fontWeight: '700', fontFamily: 'var(--font-display)' }}>
                Recommended Action Checklist
              </h5>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <input type="checkbox" defaultChecked={result.score > 20} style={{ marginTop: '4px', width: '16px', height: '16px', accentColor: 'var(--color-secondary)' }} />
                  <div>
                    <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white' }}>Restrict & Mute Communication</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Block the user on target platforms. Do not reply or engage with comments, as interactions often escalate bullying.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <input type="checkbox" defaultChecked={result.score > 50} style={{ marginTop: '4px', width: '16px', height: '16px', accentColor: 'var(--color-secondary)' }} />
                  <div>
                    <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white' }}>Generate Incident Evidence Dossier</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Use the <strong style={{ color: 'var(--color-secondary)' }}>Evidence Reporter</strong> to hash this text with timestamp credentials to lock screenshots into verified formats.</p>
                  </div>
                </div>

                {result.categories.threats.count > 0 && (
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', borderLeft: '3px solid var(--color-danger)', paddingLeft: '8px' }}>
                    <div style={{ width: '10px' }}></div>
                    <div>
                      <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--color-danger)' }}>File Crime Cell Complaint (Sec 66D/66E IT Act)</span>
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Verbal threat patterns and morphing attempt notifications fall under identity theft regulations. Submit detailed logs to local helplines (1930).</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
