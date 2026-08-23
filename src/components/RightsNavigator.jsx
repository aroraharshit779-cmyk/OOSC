import React, { useState } from 'react';
import { DISPUTES_CATEGORIES } from '../data/disputesData';
import { Shield, Home, ShoppingBag, Briefcase, ShieldAlert, ArrowRight, CheckCircle2, Volume2, VolumeX, FileText, AlertTriangle } from 'lucide-react';

export default function RightsNavigator({ onNavigateToNotice }) {
  const [activeCategory, setActiveCategory] = useState('tenant');
  const [selectedTopicId, setSelectedTopicId] = useState('tenant-deposit');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeCategoryObj = DISPUTES_CATEGORIES.find(c => c.id === activeCategory);
  const selectedTopic = activeCategoryObj?.topics.find(t => t.id === selectedTopicId) || activeCategoryObj?.topics[0];

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    }
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Home': return <Home size={20} />;
      case 'ShoppingBag': return <ShoppingBag size={20} />;
      case 'Briefcase': return <Briefcase size={20} />;
      case 'ShieldAlert': return <ShieldAlert size={20} />;
      default: return <Shield size={20} />;
    }
  };

  return (
    <div className="module-container">
      {/* Module Hero */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <Shield size={16} />
          <span>Module 2: Rights Navigator & Dispute Resolver</span>
        </div>
        <h2>Citizens' Rights Navigator</h2>
        <p>
          Diagnose tenant, consumer, workplace, and civic disputes. Learn your legal rights, governing statutes, evidence requirements, and exact step-by-step action roadmaps.
        </p>
      </div>

      {/* Category Pills */}
      <div className="category-bar">
        {DISPUTES_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => {
              setActiveCategory(cat.id);
              setSelectedTopicId(cat.topics[0]?.id);
            }}
          >
            {getCategoryIcon(cat.icon)}
            <span>{cat.title}</span>
          </button>
        ))}
      </div>

      <div className="module-grid">
        {/* Left Topics List */}
        <div className="topics-sidebar glass-card">
          <h3 className="section-title">Common Grievances</h3>
          <div className="topics-list">
            {activeCategoryObj?.topics.map(topic => (
              <div
                key={topic.id}
                className={`topic-card ${selectedTopicId === topic.id ? 'active' : ''}`}
                onClick={() => setSelectedTopicId(topic.id)}
              >
                <div className="topic-header">
                  <h4>{topic.title}</h4>
                  <span className={`severity-badge severity-${topic.severity.toLowerCase()}`}>
                    {topic.severity}
                  </span>
                </div>
                <p className="topic-sub">{topic.summary.slice(0, 75)}...</p>
                <div className="topic-law">{topic.lawRef}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Topic Resolution Detail */}
        {selectedTopic && (
          <div className="topic-detail-column space-y-4">
            {/* Overview Card */}
            <div className="detail-card glass-card">
              <div className="detail-header">
                <div>
                  <span className="law-tag">{selectedTopic.lawRef}</span>
                  <h2>{selectedTopic.title}</h2>
                </div>
                <button
                  className="speech-btn"
                  onClick={() => handleSpeak(`${selectedTopic.title}. ${selectedTopic.summary}. Key Rights: ${selectedTopic.keyRights.join('. ')}`)}
                  title="Read Aloud with Voice Assistant"
                >
                  {isSpeaking ? <VolumeX size={18} className="text-emerald-400" /> : <Volume2 size={18} />}
                  <span>{isSpeaking ? 'Stop Audio' : 'Listen'}</span>
                </button>
              </div>

              <p className="summary-text">{selectedTopic.summary}</p>

              {/* Key Entitlements */}
              <div className="rights-box">
                <h4>
                  <Shield className="text-emerald-400" size={18} />
                  Your Enforceable Legal Rights
                </h4>
                <ul>
                  {selectedTopic.keyRights.map((right, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Plan Timeline */}
              <div className="roadmap-box">
                <h4>
                  <ArrowRight className="text-cyan-400" size={18} />
                  Recommended Step-by-Step Resolution Roadmap
                </h4>
                <div className="steps-container">
                  {selectedTopic.actionSteps.map((s) => (
                    <div key={s.step} className="step-node">
                      <div className="step-number">{s.step}</div>
                      <div className="step-content">
                        <h5>Step {s.step}</h5>
                        <p>{s.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button to Legal Notice Builder */}
              {selectedTopic.formTemplateId && (
                <div className="action-callout">
                  <div>
                    <h4>Ready to take legal action?</h4>
                    <p>Auto-generate a pre-litigation Legal Demand Notice tailored to this dispute in 1 click.</p>
                  </div>
                  <button
                    className="btn btn-emerald"
                    onClick={() => onNavigateToNotice(selectedTopic.formTemplateId)}
                  >
                    <FileText size={18} />
                    Draft Legal Notice Now
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
