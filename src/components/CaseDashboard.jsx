import React from 'react';
import { downloadPDF } from '../services/pdfGenerator';
import { FileText, Clock, CheckCircle2, AlertCircle, Download, Trash2, Shield, ArrowRight } from 'lucide-react';

export default function CaseDashboard({ cases, onDeleteCase, onSelectCase }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Drafted':
        return <span className="badge badge-amber"><Clock size={12} /> Drafted</span>;
      case 'Notice Served':
      case 'Sent':
        return <span className="badge badge-cyan"><ArrowRight size={12} /> Notice Served</span>;
      case 'Response Pending':
        return <span className="badge badge-blue"><Clock size={12} /> Response Pending (30 Days)</span>;
      case 'Resolved':
        return <span className="badge badge-emerald"><CheckCircle2 size={12} /> Resolved</span>;
      default:
        return <span className="badge badge-secondary">{status}</span>;
    }
  };

  return (
    <div className="module-container">
      {/* Hero */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <Shield size={16} />
          <span>Case Dashboard & Timeline Tracker</span>
        </div>
        <h2>My Civic & Legal Cases Tracker</h2>
        <p>
          Track all your drafted RTI applications, legal notices, and public grievances in one place with statutory timelines and downloadable case dossiers.
        </p>
      </div>

      <div className="space-y-4">
        {cases.length === 0 ? (
          <div className="glass-card empty-preview">
            <FileText size={48} className="empty-icon" />
            <h4>No Active Cases Saved</h4>
            <p>Generate an RTI application or Legal Notice and click "Save Case" to track your legal actions here.</p>
          </div>
        ) : (
          <div className="grid-cards">
            {cases.map((c) => (
              <div key={c.id} className="case-card glass-card">
                <div className="case-card-header">
                  <div>
                    <span className="case-cat">{c.category}</span>
                    <h3>{c.title}</h3>
                  </div>
                  {getStatusBadge(c.status)}
                </div>

                <div className="case-meta">
                  <div><strong>Applicant:</strong> {c.applicant}</div>
                  <div><strong>Authority / Recipient:</strong> {c.department}</div>
                  <div><strong>Created Date:</strong> {c.dateCreated}</div>
                </div>

                {/* Timeline Progress bar */}
                <div className="case-timeline">
                  <div className="timeline-node active-node">
                    <div className="node-dot">1</div>
                    <span>Drafted</span>
                  </div>
                  <div className={`timeline-line ${c.status !== 'Drafted' ? 'active-line' : ''}`}></div>
                  <div className={`timeline-node ${c.status !== 'Drafted' ? 'active-node' : ''}`}>
                    <div className="node-dot">2</div>
                    <span>Sent</span>
                  </div>
                  <div className={`timeline-line ${c.status === 'Resolved' ? 'active-line' : ''}`}></div>
                  <div className={`timeline-node ${c.status === 'Resolved' ? 'active-node' : ''}`}>
                    <div className="node-dot">3</div>
                    <span>Resolved</span>
                  </div>
                </div>

                <div className="case-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => downloadPDF({ title: c.title, content: c.content, filename: `${c.id}.pdf` })}
                  >
                    <Download size={14} />
                    Download PDF
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteCase(c.id)}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
