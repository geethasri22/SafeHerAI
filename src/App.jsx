import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UserX, 
  ScanLine, 
  HeartCrack, 
  MessageSquare, 
  FileText, 
  HelpCircle, 
  ShieldCheck,
  ShieldAlert,
  Info
} from 'lucide-react';

// Import Views
import Dashboard from './components/Dashboard';
import FakeProfileDetector from './components/FakeProfileDetector';
import DeepfakeDetector from './components/DeepfakeDetector';
import HarassmentAnalyzer from './components/HarassmentAnalyzer';
import SafetyChatbot from './components/SafetyChatbot';
import EmergencyReporting from './components/EmergencyReporting';
import AwarenessHub from './components/AwarenessHub';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'fake-profile', label: 'Fake Profile Check', icon: <UserX size={20} /> },
    { id: 'deepfake', label: 'Deepfake Scanner', icon: <ScanLine size={20} /> },
    { id: 'harassment', label: 'Toxicity Analyzer', icon: <HeartCrack size={20} /> },
    { id: 'chatbot', label: 'Cyber Law AI', icon: <MessageSquare size={20} /> },
    { id: 'emergency', label: 'Evidence Dossier', icon: <FileText size={20} /> },
    { id: 'awareness', label: 'Awareness Hub', icon: <HelpCircle size={20} /> }
  ];

  // Render view depending on navigation selections
  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'fake-profile':
        return <FakeProfileDetector />;
      case 'deepfake':
        return <DeepfakeDetector />;
      case 'harassment':
        return <HarassmentAnalyzer />;
      case 'chatbot':
        return <SafetyChatbot />;
      case 'emergency':
        return <EmergencyReporting />;
      case 'awareness':
        return <AwarenessHub />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation - Desktop (Responsive hidden on small screens) */}
      <aside className="app-sidebar no-print">
        <div className="brand-section">
          <div className="brand-icon">
            <ShieldCheck size={24} fill="none" />
          </div>
          <span className="brand-logo-text">SafeHerAI</span>
        </div>

        <nav style={{ flexGrow: 1 }}>
          <ul className="sidebar-menu">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`menu-item-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <Info size={16} />
          <span>Local Client Engine v1.0.0</span>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="app-main">
        {renderView()}
      </main>

      {/* Bottom Navigation Bar - Mobile viewports (Responsive shown on mobile) */}
      <div className="mobile-nav-bar no-print">
        {menuItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span style={{ fontSize: '0.65rem' }}>
              {item.id === 'dashboard' ? 'Home' : item.id === 'fake-profile' ? 'Fake' : item.id === 'deepfake' ? 'Deep' : item.id === 'harassment' ? 'Tox' : 'AI'}
            </span>
          </button>
        ))}
        {/* Toggle secondary actions like reporting & hub */}
        <button 
          className={`mobile-nav-item ${['emergency', 'awareness'].includes(activeTab) ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === 'emergency' ? 'awareness' : 'emergency')}
        >
          <FileText size={20} />
          <span style={{ fontSize: '0.65rem' }}>Report</span>
        </button>
      </div>
    </div>
  );
}
