import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RTIAgent from './components/RTIAgent';
import RightsNavigator from './components/RightsNavigator';
import SchemeEligibility from './components/SchemeEligibility';
import FormFiller from './components/FormFiller';
import JargonBuster from './components/JargonBuster';
import CaseDashboard from './components/CaseDashboard';
import JudgePresentationModal from './components/JudgePresentationModal';

// Initial sample cases for visual completeness
const INITIAL_CASES = [
  {
    id: 'case-sample-1',
    title: 'RTI: Road Maintenance & Pothole Log on NH-44',
    category: 'RTI Application',
    department: 'Ministry of Road Transport and Highways (MoRTH)',
    applicant: 'Harshit Sharma',
    dateCreated: '20/08/2026',
    status: 'Response Pending',
    content: `FORM 'A'\nAPPLICATION FOR INFORMATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005\n\nTo,\nThe CPIO, MoRTH, Transport Bhawan, New Delhi.\n\nSubject: Road Repair Status on NH-44 Stretches...\n`
  },
  {
    id: 'case-sample-2',
    title: 'Legal Notice: Refund of Security Deposit (₹65,000)',
    category: 'Legal Demand Notice',
    department: 'Suresh Kumar (Landlord)',
    applicant: 'Rahul Verma',
    dateCreated: '15/08/2026',
    status: 'Notice Served',
    content: `REGD. POST A.D. / SPEED POST\nLEGAL DEMAND NOTICE FOR REFUND OF SECURITY DEPOSIT\n\nTO: Suresh Kumar...\n`
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('rti');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('civicshield_gemini_key') || '');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showJudgeModal, setShowJudgeModal] = useState(false);
  const [formFillerTemplate, setFormFillerTemplate] = useState('notice-tenant-deposit');

  const [cases, setCases] = useState(() => {
    const saved = localStorage.getItem('civicshield_cases');
    return saved ? JSON.parse(saved) : INITIAL_CASES;
  });

  useEffect(() => {
    localStorage.setItem('civicshield_cases', JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const handleSaveCase = (newCase) => {
    setCases(prev => [newCase, ...prev]);
  };

  const handleDeleteCase = (caseId) => {
    setCases(prev => prev.filter(c => c.id !== caseId));
  };

  const handleNavigateToNotice = (templateId) => {
    setFormFillerTemplate(templateId);
    setActiveTab('forms');
  };

  return (
    <div className="app-layout">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiKey={apiKey}
        setApiKey={setApiKey}
        onOpenJudgeModal={() => setShowJudgeModal(true)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      <main className="main-content">
        {activeTab === 'rti' && (
          <RTIAgent apiKey={apiKey} onSaveCase={handleSaveCase} />
        )}

        {activeTab === 'rights' && (
          <RightsNavigator onNavigateToNotice={handleNavigateToNotice} />
        )}

        {activeTab === 'schemes' && (
          <SchemeEligibility />
        )}

        {activeTab === 'forms' && (
          <FormFiller
            defaultTemplateId={formFillerTemplate}
            apiKey={apiKey}
            onSaveCase={handleSaveCase}
          />
        )}

        {activeTab === 'jargon' && (
          <JargonBuster apiKey={apiKey} />
        )}

        {activeTab === 'cases' && (
          <CaseDashboard
            cases={cases}
            onDeleteCase={handleDeleteCase}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-container">
          <p>© 2026 CivicShield AI — Built for OOSC Hackathon (Problem Statement 3: AI for Civic & Legal Empowerment)</p>
          <div className="footer-links">
            <button className="footer-link-btn" onClick={() => setShowJudgeModal(true)}>
              Judge Presentation & Pitch Deck
            </button>
          </div>
        </div>
      </footer>

      {showJudgeModal && (
        <JudgePresentationModal onClose={() => setShowJudgeModal(false)} />
      )}
    </div>
  );
}
