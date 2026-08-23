import React, { useState, useEffect } from 'react';
import { generateLegalNotice } from '../services/aiEngine';
import { downloadPDF } from '../services/pdfGenerator';
import { FileText, Download, Copy, Check, Save, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FormFiller({ defaultTemplateId, apiKey, onSaveCase }) {
  const [templateId, setTemplateId] = useState(defaultTemplateId || 'notice-tenant-deposit');

  const [senderName, setSenderName] = useState('Rahul Verma');
  const [senderAddress, setSenderAddress] = useState('Flat 402, Sunshine Apartments, Indiranagar, Bengaluru - 560038');
  const [senderPhone, setSenderPhone] = useState('+91 99887 76655');
  const [senderEmail, setSenderEmail] = useState('rahul.verma@example.com');

  const [recipientName, setRecipientName] = useState('Suresh Kumar (Landlord / Managing Director)');
  const [recipientAddress, setRecipientAddress] = useState('Plot 15, Koramangala 4th Block, Bengaluru - 560034');
  const [recipientPhone, setRecipientPhone] = useState('+91 91234 56789');
  const [recipientEmail, setRecipientEmail] = useState('suresh.landlord@example.com');

  const [claimAmount, setClaimAmount] = useState('65000');
  const [startDate, setStartDate] = useState('1st August 2023');
  const [description, setDescription] = useState(
    "Landlord refused to return the ₹65,000 security deposit after vacating the property on 31st July 2024. Property was handed over in pristine condition with video proof. Landlord falsely claimed painting costs despite no clause in agreement."
  );

  const [generatedDraft, setGeneratedDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (defaultTemplateId) {
      setTemplateId(defaultTemplateId);
    }
  }, [defaultTemplateId]);

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    try {
      const draft = await generateLegalNotice({
        noticeType: templateId.replace('notice-', ''),
        senderDetails: { name: senderName, address: senderAddress, phone: senderPhone, email: senderEmail },
        recipientDetails: { name: recipientName, address: recipientAddress, phone: recipientPhone, email: recipientEmail },
        incidentDetails: { startDate, description },
        claimAmount,
        apiKey
      });
      setGeneratedDraft(draft);
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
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
      title: "Legal Demand Notice",
      content: generatedDraft,
      filename: `legal_notice_${templateId}_${Date.now().toString().slice(-4)}.pdf`
    });
  };

  const handleSaveToDashboard = () => {
    onSaveCase({
      id: `case-notice-${Date.now()}`,
      title: `Legal Notice: ${templateId}`,
      category: 'Legal Demand Notice',
      department: recipientName,
      applicant: senderName,
      dateCreated: new Date().toLocaleDateString('en-IN'),
      status: 'Notice Served',
      content: generatedDraft
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="module-container">
      {/* Hero */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <FileText size={16} />
          <span>Module 4: Conversational Form-Filler & Legal Notice Studio</span>
        </div>
        <h2>Automated Legal Notice & Document Generator</h2>
        <p>
          Interview questionnaire auto-populates enforceable legal demand notices, statutory consumer claims, and public grievances in compliance with Indian civil and statutory law.
        </p>
      </div>

      <div className="module-grid">
        {/* Input Form Column */}
        <div className="input-column glass-card">
          <h3 className="section-title">
            <Sparkles className="text-emerald-400" size={20} />
            Document Type & Case Details
          </h3>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="form-group">
              <label>Select Legal Notice Template *</label>
              <select
                className="input-field select-field"
                value={templateId}
                onChange={(e) => setTemplateId(e.target.value)}
              >
                <option value="notice-tenant-deposit">Tenant Security Deposit Demand Notice</option>
                <option value="notice-consumer-defect">Consumer Defective Product / Service Notice (CPA 2019)</option>
                <option value="notice-workplace-salary">Workplace Unpaid Salary & Relieving Letter Notice</option>
                <option value="notice-cpgrams-civic">CPGRAMS Central Public Grievance Draft</option>
              </select>
            </div>

            {/* Sender / Complainant Details */}
            <div className="fieldset-box">
              <h4 className="fieldset-title">Complainant (Your Information)</h4>
              <div className="grid-2">
                <div className="form-group">
                  <label>Full Legal Name *</label>
                  <input
                    type="text"
                    className="input-field"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    className="input-field"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Postal Address *</label>
                <input
                  type="text"
                  className="input-field"
                  value={senderAddress}
                  onChange={(e) => setSenderAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="input-field"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Recipient / Opposite Party Details */}
            <div className="fieldset-box">
              <h4 className="fieldset-title">Opposite Party (Landlord / Company / Employer)</h4>
              <div className="grid-2">
                <div className="form-group">
                  <label>Recipient Name / Title *</label>
                  <input
                    type="text"
                    className="input-field"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Recipient Phone / Email</label>
                  <input
                    type="text"
                    className="input-field"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Recipient Registered Address *</label>
                <input
                  type="text"
                  className="input-field"
                  value={recipientAddress}
                  onChange={(e) => setRecipientAddress(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Incident & Claim Amount */}
            <div className="grid-2">
              <div className="form-group">
                <label>Claim Amount (₹ INR)</label>
                <input
                  type="text"
                  className="input-field"
                  value={claimAmount}
                  onChange={(e) => setClaimAmount(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Agreement / Transaction Date</label>
                <input
                  type="text"
                  className="input-field"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description of Breach / Grievance *</label>
              <textarea
                className="input-field textarea-md"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="btn btn-primary btn-full"
            >
              {isGenerating ? 'Drafting Legal Notice...' : 'Generate Legal Demand Notice'}
            </button>
          </form>
        </div>

        {/* Live Document Output */}
        <div className="output-column">
          <div className="preview-card glass-card">
            <div className="preview-header">
              <h3>Formatted Document Draft</h3>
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
                <textarea
                  className="draft-editor"
                  value={generatedDraft}
                  onChange={(e) => setGeneratedDraft(e.target.value)}
                />
              </div>
            ) : (
              <div className="empty-preview">
                <FileText size={48} className="empty-icon" />
                <h4>No Document Generated Yet</h4>
                <p>Select your template, enter complainant and recipient details, and click "Generate Legal Demand Notice".</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
