import React from 'react';
import { Award, CheckCircle2, Shield, Sparkles, Code2, Zap, Layers, FileText } from 'lucide-react';

export default function JudgePresentationModal({ onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card pitch-modal">
        <div className="modal-header">
          <div className="flex items-center gap-2">
            <Award className="text-amber-400" size={24} />
            <h3>OOSC Hackathon Evaluation Matrix & Pitch Deck</h3>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body space-y-4">
          <div className="pitch-banner">
            <h2>CivicShield AI</h2>
            <p>Problem Statement 3: AI for Civic & Legal Empowerment</p>
          </div>

          {/* Key Evaluation Metrics Grid */}
          <div className="pitch-grid">
            <div className="pitch-card">
              <div className="pitch-icon-wrap text-emerald-400">
                <Sparkles size={22} />
              </div>
              <h4>1. Innovation</h4>
              <p>
                First platform unifying <strong>all 4 illustrative directions</strong> (RTI Generator, Rights Resolver, Scheme Matcher, Form Filler) with an offline-first hybrid AI engine and plain-language jargon translator.
              </p>
            </div>

            <div className="pitch-card">
              <div className="pitch-icon-wrap text-cyan-400">
                <Code2 size={22} />
              </div>
              <h4>2. Technical Implementation</h4>
              <p>
                Built with React + Vite, custom legal heuristic synthesis, client-side PDF renderer (jsPDF), Web Speech voice accessibility, and optional Gemini LLM API integration.
              </p>
            </div>

            <div className="pitch-card">
              <div className="pitch-icon-wrap text-purple-400">
                <Zap size={22} />
              </div>
              <h4>3. Feasibility & Scalability</h4>
              <p>
                Zero-friction setup. Runs 100% locally with offline fallbacks. Scaleable to all 28 Indian states, municipal bodies, and international civic tech domains.
              </p>
            </div>

            <div className="pitch-card">
              <div className="pitch-icon-wrap text-amber-400">
                <Layers size={22} />
              </div>
              <h4>4. Code Quality & UX</h4>
              <p>
                Modular CSS design system, dark slate aesthetic, glassmorphism, responsive viewports, and local storage case tracking.
              </p>
            </div>
          </div>

          {/* Module Breakdown Checklist for Judges */}
          <div className="judge-checklist">
            <h4>Checklist of Delivered Features:</h4>
            <ul>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>RTI Drafting Agent:</strong> Section 6(1) format, department PIO matching, statutory timelines.</li>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>Rights Navigator:</strong> Tenant, Consumer, Workplace & Civic dispute diagnostic trees.</li>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>Scheme Eligibility Reader:</strong> Income/age benefit calculator with document checklist.</li>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>Conversational Form Filler:</strong> Legal notices (Landlord deposit, Consumer CPA 2019, Salary notice).</li>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>Bureaucracy Jargon Buster:</strong> Legal dictionary & text simplification engine.</li>
              <li><CheckCircle2 size={16} className="text-emerald-400" /> <strong>PDF Export & Voice Assistant:</strong> One-click print/PDF download & Web Speech API reader.</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Close & Explore Prototype</button>
        </div>
      </div>
    </div>
  );
}
