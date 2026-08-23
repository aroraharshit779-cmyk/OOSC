import React, { useState } from 'react';
import { DEPARTMENTS_DATA, RTI_LAWS_SUMMARY } from '../data/departmentsData';
import { generateRTIDraft } from '../services/aiEngine';
import { downloadPDF } from '../services/pdfGenerator';
import { FileText, Download, Copy, Check, Sparkles, Clock, ShieldCheck, HelpCircle, Save } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RTIAgent({ apiKey, onSaveCase }) {
  const [applicantName, setApplicantName] = useState('Harshit Sharma');
  const [address, setAddress] = useState('H.No. 42, Civil Lines, Sector 14, New Delhi - 110001');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [selectedDeptId, setSelectedDeptId] = useState('mrd');
  const [customDept, setCustomDept] = useState('');
  const [subject, setSubject] = useState('Road Repair and Pothole Maintenance on NH-44 Stretches');
  const [period, setPeriod] = useState('January 2024 to Present');
  const [specificQuestions, setSpecificQuestions] = useState(
    "Daily progress report and action taken on complaint ID #NH44-9021.\nNames and designations of officials responsible for road maintenance inspection.\nCertified copy of contractor tender agreement and delay penalty clauses."
  );

  const [generatedDraft, setGeneratedDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    try {
      const draft = await generateRTIDraft({
        applicantName,
        address,
        phone,
        departmentId: selectedDeptId,
        customDept,
        subject,
        period,
        specificQuestions,
        apiKey
      });
      setGeneratedDraft(draft);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    downloadPDF({
      title: "RTI Application under Section 6(1)",
      content: generatedDraft,
      filename: `rti_application_${selectedDeptId}_${Date.now().toString().slice(-4)}.pdf`
    });
  };

  const handleSaveToDashboard = () => {
    const activeDept = DEPARTMENTS_DATA.find(d => d.id === selectedDeptId);
    onSaveCase({
      id: `case-rti-${Date.now()}`,
      title: `RTI: ${subject}`,
      category: 'RTI Application',
      department: activeDept ? activeDept.name : 'Public Authority',
      applicant: applicantName,
      dateCreated: new Date().toLocaleDateString('en-IN'),
      status: 'Drafted',
      content: generatedDraft
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const selectedDeptObj = DEPARTMENTS_DATA.find(d => d.id === selectedDeptId);

  return (
    <div className="module-container">
      {/* Module Header */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <FileText size={16} />
          <span>Module 1: RTI Drafting Agent</span>
        </div>
        <h2>Right to Information (RTI) Application Builder</h2>
        <p>
          Convert your plain-language questions into an official, legally structured RTI application under Section 6(1) of the RTI Act 2005 with statutory clauses and department address matching.
        </p>
      </div>

      <div className="module-grid">
        {/* Left Input Form */}
        <div className="input-column glass-card">
          <h3 className="section-title">
            <Sparkles className="text-emerald-400" size={20} />
            Applicant & Department Details
          </h3>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid-2">
              <div className="form-group">
                <label>Applicant Full Name *</label>
                <input
                  type="text"
                  className="input-field"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Phone Number</label>
                <input
                  type="text"
                  className="input-field"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Postal Address for Communication *</label>
              <textarea
                className="input-field textarea-sm"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Target Government Department / Authority</label>
              <select
                className="input-field select-field"
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
              >
                {DEPARTMENTS_DATA.map(dept => (
                  <option key={dept.id} value={dept.id}>
                    {dept.category} — {dept.name}
                  </option>
                ))}
                <option value="custom">+ Custom Department / State Authority</option>
              </select>
            </div>

            {selectedDeptId === 'custom' && (
              <div className="form-group">
                <label>Enter Custom Department Name & Address</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Chief Engineer, Delhi Development Authority (DDA)"
                  value={customDept}
                  onChange={(e) => setCustomDept(e.target.value)}
                  required
                />
              </div>
            )}

            {/* Department Quick Info Box */}
            {selectedDeptObj && (
              <div className="info-callout">
                <div className="info-row">
                  <strong>Target CPIO Address:</strong>
                  <span>{selectedDeptObj.pioAddress}</span>
                </div>
                <div className="info-row">
                  <strong>Prescribed Fee:</strong>
                  <span className="badge badge-emerald">₹{selectedDeptObj.feeAmount} ({selectedDeptObj.paymentModes.join(', ')})</span>
                </div>
                <div className="info-row">
                  <strong>Sample Queries for this Dept:</strong>
                  <div className="chip-wrap">
                    {selectedDeptObj.sampleQueries.map((sq, i) => (
                      <button
                        key={i}
                        type="button"
                        className="chip-btn"
                        onClick={() => { setSubject(sq); setSpecificQuestions(`Provide detailed progress report and action taken on ${sq}.\nNames of officers accountable.`); }}
                      >
                        + {sq.slice(0, 35)}...
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Subject of Application *</label>
              <input
                type="text"
                className="input-field"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Period of Information Sought</label>
              <input
                type="text"
                className="input-field"
                value={period}
                placeholder="e.g. Financial Year 2023-2024 or Last 6 Months"
                onChange={(e) => setPeriod(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Specific Questions / Documents Requested (One per line) *</label>
              <textarea
                className="input-field textarea-md"
                value={specificQuestions}
                onChange={(e) => setSpecificQuestions(e.target.value)}
                placeholder="1. What is the status of...\n2. Provide certified copies of..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="btn btn-primary btn-full"
            >
              {isGenerating ? (
                <>
                  <div className="spinner"></div>
                  Synthesizing RTI Draft...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Generate Official RTI Application
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Output & Live Preview */}
        <div className="output-column">
          <div className="preview-card glass-card">
            <div className="preview-header">
              <h3>Live Document Draft Preview</h3>
              {generatedDraft && (
                <div className="action-button-group">
                  <button className="btn btn-secondary btn-sm" onClick={handleCopy}>
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={handleDownload}>
                    <Download size={14} />
                    Download PDF
                  </button>
                  <button className="btn btn-emerald btn-sm" onClick={handleSaveToDashboard}>
                    <Save size={14} />
                    {savedSuccess ? 'Saved!' : 'Save Case'}
                  </button>
                </div>
              )}
            </div>

            {generatedDraft ? (
              <div className="document-paper">
                <pre>{generatedDraft}</pre>
              </div>
            ) : (
              <div className="empty-preview">
                <FileText size={48} className="empty-icon" />
                <h4>No Draft Generated Yet</h4>
                <p>Fill in your details on the left and click "Generate Official RTI Application" to create your legally formatted RTI document.</p>
              </div>
            )}
          </div>

          {/* Statutory Timelines Guide */}
          <div className="timelines-card glass-card">
            <h4>
              <Clock className="text-cyan-400" size={18} />
              RTI Act Statutory Timelines & Rules
            </h4>
            <div className="timeline-grid">
              {RTI_LAWS_SUMMARY.timelines.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-badge">{item.time}</div>
                  <div className="timeline-desc">{item.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
