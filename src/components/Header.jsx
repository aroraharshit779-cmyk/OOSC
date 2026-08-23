import React, { useState } from 'react';
import { Shield, Sparkles, Key, FileText, Award, Moon, Sun, Volume2 } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, apiKey, setApiKey, onOpenJudgeModal, isDarkMode, setIsDarkMode }) {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey || '');

  const saveKey = () => {
    setApiKey(tempKey);
    localStorage.setItem('civicshield_gemini_key', tempKey);
    setShowKeyModal(false);
  };

  return (
    <header className="app-header">
      <div className="header-container">
        {/* Brand Logo */}
        <div className="brand-section" onClick={() => setActiveTab('rti')}>
          <div className="brand-logo-glow">
            <Shield className="brand-icon" />
          </div>
          <div>
            <div className="brand-title-wrap">
              <span className="brand-name">CivicShield</span>
              <span className="brand-badge">AI</span>
            </div>
            <p className="brand-subtitle">AI for Civic & Legal Empowerment</p>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="nav-menu">
          <button
            className={`nav-btn ${activeTab === 'rti' ? 'active' : ''}`}
            onClick={() => setActiveTab('rti')}
          >
            <FileText size={18} />
            <span>RTI Agent</span>
          </button>

          <button
            className={`nav-btn ${activeTab === 'rights' ? 'active' : ''}`}
            onClick={() => setActiveTab('rights')}
          >
            <Shield size={18} />
            <span>Rights Navigator</span>
          </button>

          <button
            className={`nav-btn ${activeTab === 'schemes' ? 'active' : ''}`}
            onClick={() => setActiveTab('schemes')}
          >
            <Sparkles size={18} />
            <span>Scheme Matcher</span>
          </button>

          <button
            className={`nav-btn ${activeTab === 'forms' ? 'active' : ''}`}
            onClick={() => setActiveTab('forms')}
          >
            <FileText size={18} />
            <span>Legal Notice Studio</span>
          </button>

          <button
            className={`nav-btn ${activeTab === 'jargon' ? 'active' : ''}`}
            onClick={() => setActiveTab('jargon')}
          >
            <Sparkles size={18} />
            <span>Jargon Buster</span>
          </button>

          <button
            className={`nav-btn ${activeTab === 'cases' ? 'active' : ''}`}
            onClick={() => setActiveTab('cases')}
          >
            <FileText size={18} />
            <span>My Cases</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="header-actions">
          <button
            className="action-pill pitch-pill"
            onClick={onOpenJudgeModal}
            title="Hackathon Presentation & Evaluation Matrix"
          >
            <Award size={16} />
            <span>Judge Deck</span>
          </button>

          <button
            className={`action-pill ${apiKey ? 'active-key' : ''}`}
            onClick={() => setShowKeyModal(true)}
            title="Configure Gemini API Key (Optional)"
          >
            <Key size={16} />
            <span>{apiKey ? 'API Active' : 'Set API Key'}</span>
          </button>

          <button
            className="theme-toggle-btn"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Toggle Dark/Light Mode"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-card">
            <div className="modal-header">
              <div className="flex items-center gap-2">
                <Key className="text-emerald-400" size={22} />
                <h3>Configure AI Engine (Gemini Key)</h3>
              </div>
              <button className="close-btn" onClick={() => setShowKeyModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p className="modal-desc">
                CivicShield AI features a <strong>100% functional offline synthesis engine</strong> out of the box.
                If you have a Google Gemini API Key, enter it below to enable live LLM response refining.
              </p>
              <div className="form-group">
                <label>Google Gemini API Key (Optional)</label>
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
            <div className="modal-footer">
              {apiKey && (
                <button
                  className="btn btn-danger"
                  onClick={() => { setTempKey(''); setApiKey(''); localStorage.removeItem('civicshield_gemini_key'); setShowKeyModal(false); }}
                >
                  Clear Key
                </button>
              )}
              <button className="btn btn-secondary" onClick={() => setShowKeyModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveKey}>Save & Activate</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
