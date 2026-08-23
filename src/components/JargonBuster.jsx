import React, { useState } from 'react';
import { JARGON_DICTIONARY } from '../data/jargonData';
import { translateJargonToPlain } from '../services/aiEngine';
import { Search, Sparkles, BookOpen, ArrowRight, CheckCircle2, Copy } from 'lucide-react';

export default function JargonBuster({ apiKey }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [inputLegalese, setInputLegalese] = useState(
    "Notice under Section 7(1) of the RTI Act 2005: The application is rejected ex-parte due to lack of locus standi, as the matter involves third party information protected under Section 8(1)(j). The applicant may file a first appeal to the First Appellate Authority (FAA) within 30 days."
  );
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const categories = ['All', ...new Set(JARGON_DICTIONARY.map(j => j.category))];

  const filteredJargon = JARGON_DICTIONARY.filter(j => {
    const matchesSearch = j.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.plainMeaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || j.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleTranslate = async (e) => {
    if (e) e.preventDefault();
    setIsTranslating(true);
    try {
      const result = await translateJargonToPlain(inputLegalese, apiKey);
      setTranslatedText(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="module-container">
      {/* Hero */}
      <div className="module-hero glass-card">
        <div className="hero-badge">
          <BookOpen size={16} />
          <span>Module 5: Bureaucracy Jargon Buster & Plain Language Translator</span>
        </div>
        <h2>Legal & Bureaucracy Plain Language Translator</h2>
        <p>
          Translate intimidating government notices, legal legalese, and bureaucratic language into 5th-grade plain language with actionable citizen advice.
        </p>
      </div>

      <div className="module-grid">
        {/* Left Column: Live Text Simplifier */}
        <div className="input-column glass-card">
          <h3 className="section-title">
            <Sparkles className="text-emerald-400" size={20} />
            Paste Complex Government Notice / Legalese
          </h3>

          <form onSubmit={handleTranslate} className="space-y-4">
            <div className="form-group">
              <label>Official Text / Bureaucratic Letter Snippet</label>
              <textarea
                className="input-field textarea-md"
                value={inputLegalese}
                onChange={(e) => setInputLegalese(e.target.value)}
                placeholder="Paste any government notice, court order, or official letter here..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={isTranslating}
              className="btn btn-primary btn-full"
            >
              {isTranslating ? 'Translating to Plain Language...' : 'Simplify to Plain Language'}
            </button>
          </form>

          {translatedText && (
            <div className="translated-box mt-4">
              <h4>Simplified Citizen Explanation</h4>
              <div className="markdown-body">
                {translatedText.split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Jargon Dictionary */}
        <div className="output-column glass-card">
          <div className="dictionary-header">
            <h3>
              <BookOpen className="text-cyan-400" size={20} />
              Civic & Legal Term Dictionary
            </h3>

            {/* Search Box */}
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search legal terms (e.g. CPIO, Prima Facie, Locus Standi)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="chip-wrap mt-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`chip-btn ${selectedCategory === cat ? 'active-chip' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="jargon-cards-list space-y-3 mt-4">
            {filteredJargon.map((item, idx) => (
              <div key={idx} className="jargon-card">
                <div className="jargon-header">
                  <div>
                    <h4 className="jargon-term">{item.term}</h4>
                    <span className="jargon-phonetic">[{item.phonetic}]</span>
                  </div>
                  <span className="jargon-cat-badge">{item.category}</span>
                </div>
                <div className="plain-meaning">
                  <strong>Plain Meaning:</strong> {item.plainMeaning}
                </div>
                <p className="jargon-explanation">{item.explanation}</p>
                <div className="jargon-example">
                  <em>Example: "{item.example}"</em>
                </div>
              </div>
            ))}

            {filteredJargon.length === 0 && (
              <div className="empty-preview">
                <p>No matching legal terms found for "{searchTerm}".</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
