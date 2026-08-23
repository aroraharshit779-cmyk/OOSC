import React, { useState, useMemo } from 'react';
import { evaluateSchemeEligibility } from '../services/aiEngine';
import { Sparkles, CheckCircle2, XCircle, FileCheck, ExternalLink, Filter, HelpCircle } from 'lucide-react';

export default function SchemeEligibility() {
  const [age, setAge] = useState(26);
  const [annualIncome, setAnnualIncome] = useState(180000);
  const [occupation, setOccupation] = useState('Casual Worker / Self-Employed');
  const [category, setCategory] = useState('OBC');
  const [housingStatus, setHousingStatus] = useState('Kutcha House / Renting');

  const matchedSchemes = useMemo(() => {
    return evaluateSchemeEligibility({
      age,
      annualIncome,
      occupation,
      category,
      housingStatus
    });
  }, [age, annualIncome, occupation, category, housingStatus]);

  return (
    <div className="module-container">
      {/* Module Hero */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <Sparkles size={16} />
          <span>Module 3: Government Scheme Eligibility Reader</span>
        </div>
        <h2>Welfare Scheme Eligibility & Benefit Matcher</h2>
        <p>
          Enter your profile details to instantly calculate eligibility across major central & state welfare schemes, unlock benefits up to ₹5 Lakhs, and get your personalized document checklist.
        </p>
      </div>

      <div className="module-grid">
        {/* Profile Filter Card */}
        <div className="input-column glass-card">
          <h3 className="section-title">
            <Filter className="text-emerald-400" size={20} />
            Citizen Profile Questionnaire
          </h3>

          <div className="space-y-4">
            <div className="form-group">
              <label>Age (Years)</label>
              <input
                type="number"
                className="input-field"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min={1}
                max={100}
              />
            </div>

            <div className="form-group">
              <label>Annual Family Income (₹ INR)</label>
              <input
                type="number"
                className="input-field"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(e.target.value)}
                step={10000}
              />
              <span className="input-hint">₹{(annualIncome / 100000).toFixed(2)} Lakhs / year</span>
            </div>

            <div className="form-group">
              <label>Primary Occupation</label>
              <select
                className="input-field select-field"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
              >
                <option value="Casual Worker / Self-Employed">Casual Worker / Self-Employed</option>
                <option value="Farmer / Agriculture">Small / Marginal Farmer</option>
                <option value="Street Vendor / Hawking">Street Vendor / Hawker</option>
                <option value="Student">Student (School / College / ITI)</option>
                <option value="Salaried Employee">Salaried Private Employee</option>
                <option value="Unemployed / Homemaker">Unemployed / Homemaker</option>
              </select>
            </div>

            <div className="form-group">
              <label>Social Category</label>
              <select
                className="input-field select-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="General">General Category</option>
                <option value="OBC">OBC (Other Backward Class)</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="Minority">Religious Minority</option>
              </select>
            </div>

            <div className="form-group">
              <label>Current Housing Status</label>
              <select
                className="input-field select-field"
                value={housingStatus}
                onChange={(e) => setHousingStatus(e.target.value)}
              >
                <option value="Kutcha House / Renting">Kutcha House / Renting</option>
                <option value="Own Pucca House">Own Pucca House</option>
                <option value="Homeless / Temporary Shelter">Homeless / Temporary Shelter</option>
              </select>
            </div>
          </div>
        </div>

        {/* Schemes Results List */}
        <div className="output-column space-y-4">
          <div className="results-header">
            <h3>Matched Schemes ({matchedSchemes.filter(s => s.isEligible).length} Highly Eligible)</h3>
          </div>

          <div className="schemes-list space-y-4">
            {matchedSchemes.map(scheme => (
              <div
                key={scheme.id}
                className={`scheme-card glass-card ${scheme.isEligible ? 'eligible-border' : 'ineligible-border'}`}
              >
                <div className="scheme-header">
                  <div>
                    <span className="scheme-cat">{scheme.category}</span>
                    <h3>{scheme.title}</h3>
                  </div>
                  <div className={`match-badge ${scheme.isEligible ? 'match-high' : 'match-low'}`}>
                    {scheme.matchScore}% Match
                  </div>
                </div>

                <div className="benefit-box">
                  <strong>Financial Benefit:</strong>
                  <p>{scheme.benefit}</p>
                </div>

                {/* Reasons / Criteria Evaluation */}
                <div className="criteria-list">
                  {scheme.reasons.map((r, i) => (
                    <div key={i} className="criteria-item">
                      {r.includes('exceeds') || r.includes('outside') ? (
                        <XCircle size={15} className="text-rose-400 shrink-0" />
                      ) : (
                        <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                      )}
                      <span>{r}</span>
                    </div>
                  ))}
                </div>

                {/* Mandatory Documents Required */}
                <div className="docs-section">
                  <div className="flex items-center gap-2 mb-2">
                    <FileCheck size={16} className="text-cyan-400" />
                    <strong>Mandatory Documents Checklist:</strong>
                  </div>
                  <div className="doc-tags">
                    {scheme.documentsRequired.map((doc, idx) => (
                      <span key={idx} className="doc-chip">{doc}</span>
                    ))}
                  </div>
                </div>

                {/* Application Steps & Portal */}
                <div className="scheme-footer">
                  <a
                    href={scheme.officialPortal}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={14} />
                    Official Portal ({scheme.officialPortal.replace('https://', '')})
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
