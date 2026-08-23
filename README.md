# 🛡️ CivicShield AI - AI for Civic & Legal Empowerment

> **OOSC Hackathon Submission** | **Problem Statement 3: AI for Civic & Legal Empowerment**  
> *Translating bureaucratic complexity into clear, actionable, and automated citizen rights.*

---

## 🌟 Executive Summary

Citizens often have legitimate statutory rights and entitlements — such as Right to Information (RTI) access, consumer protections, tenant deposit rights, and government welfare eligibility — that go unused because navigating legal language and bureaucratic portals is intimidating, slow, and complex.

**CivicShield AI** bridges this gap by unifying **all four core directions** of Problem Statement 3 into a single, high-performance, web application:
1. **RTI Drafting Agent**: Converts plain-language questions into statutory Section 6(1) RTI applications mapped to official government Public Information Officers (PIOs).
2. **Rights Navigator & Dispute Resolver**: Intelligent interactive diagnostic for Tenant Rights, Consumer Protection (CPA 2019), Workplace Disputes, and Public Grievances with step-by-step action roadmaps.
3. **Scheme Eligibility Reader**: Matches citizen income/age profiles against major welfare schemes (Ayushman Bharat, PM-Kisan, PMAY Housing, PM SVANidhi) with personalized document checklists.
4. **Conversational Form-Filler & Legal Notice Studio**: Auto-populates pre-litigation Legal Demand Notices (Deposit Refunds, Product Defects, Unpaid Salary) with live editing and instant PDF generation.
5. **Bureaucracy Jargon Buster**: Translates legalese into 5th-grade plain language and includes a searchable civic terms dictionary.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User[Citizen User] --> HeaderNav[CivicShield Header & Navigation]
    HeaderNav --> M1[Module 1: RTI Drafting Agent]
    HeaderNav --> M2[Module 2: Rights Navigator]
    HeaderNav --> M3[Module 3: Scheme Eligibility Matcher]
    HeaderNav --> M4[Module 4: Legal Notice Studio]
    HeaderNav --> M5[Module 5: Jargon Buster]
    HeaderNav --> M6[Module 6: Case Dashboard & Timeline]

    M1 --> AIEngine[CivicShield AI Logic Engine]
    M2 --> AIEngine
    M3 --> AIEngine
    M4 --> AIEngine
    M5 --> AIEngine

    AIEngine --> PDF[jsPDF Engine]
    AIEngine --> Voice[Web Speech API Reader]
    AIEngine --> Storage[LocalStorage State Manager]
    AIEngine --> GeminiAPI[Optional: Google Gemini LLM API]

    PDF --> Export1[Print-Ready PDF Application]
    Storage --> Dossier[Downloadable Case Dossier]
```

---

## ✨ Key Features & Highlights

### 1. 📜 RTI (Right to Information) Drafting Agent
- Formats official applications under **Section 6(1) of the RTI Act 2005**.
- Automatically attaches mandatory statutory clauses (**Section 6(3) 5-day transfer rule**, **Section 7(1) 30-day timeline**, and penalty rules under **Section 20**).
- Department lookup for Central/State ministries with fee payment guidelines (Postal Order / Court Fee Stamp).

### 2. ⚖️ Rights Navigator & Dispute Resolver
- Interactive diagnostic tree for **Tenant disputes** (Security deposit withholding, illegal eviction), **Consumer grievances** (Defective goods, deficiency of service), **Workplace rights** (Unpaid salary, PF non-deposit), and **Civic utilities** (Potholes/roads).
- Embedded **Web Speech API** voice reader for accessibility.
- Instant 1-click bridge to auto-populate corresponding legal notices.

### 3. 🎯 Welfare Scheme Eligibility & Benefit Matcher
- Evaluates profile parameters (Age, Annual Income, Occupation, Social Category, Housing Status).
- Calculates match percentage against **Ayushman Bharat (PM-JAY)**, **PM-Kisan**, **PMAY Urban/Gramin**, **PM SVANidhi**, and **Post-Matric Scholarships**.
- Generates mandatory document checklists (Aadhaar, Ration Card, SECC proof, Income Certificate).

### 4. 📝 Legal Notice Studio & Conversational Form Filler
- Generates pre-litigation Legal Demand Notices under Indian Civil Procedure Code (CPC), Consumer Protection Act 2019, and Payment of Wages Act.
- Live side-by-side document previewer and instant PDF exporter.

### 5. 📖 Bureaucracy Jargon Buster
- Translates complex court orders, government notices, or legalese into 5th-grade plain language with key takeaway highlights.
- Interactive dictionary explaining terms like *Prima Facie*, *CPIO*, *FAA*, *Deficiency of Service*, *Locus Standi*, *Ex-Parte*, etc.

### 6. 📊 Case Tracker Dashboard
- LocalStorage persistent case manager tracking case status (*Drafted* ➔ *Sent* ➔ *Response Pending* ➔ *Resolved*).
- Visual timeline progress nodes and downloadable case dossiers.

---

## ⚡ Quick Start & Local Run Instructions

CivicShield AI runs **100% offline out-of-the-box** with zero complex setup required.

### Prerequisites
- **Node.js**: v18.0 or higher
- **NPM**: v9.0 or higher

### Steps to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/civicshield-ai.git
   cd civicshield-ai
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Local Development Server:**
   ```bash
   npm run dev
   ```

4. **Access the Web Application:**
   Open your browser and navigate to:
   `http://localhost:3000`

5. **Build for Production (Optional):**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🔑 Optional AI Engine Configuration (Gemini API)

CivicShield AI includes a **high-quality offline synthesis engine** that works without any API keys.  
If you wish to test live LLM refinement:
1. Click the **"Set API Key"** button in the top navigation bar.
2. Enter your **Google Gemini API Key** (`AIzaSy...`).
3. The platform will dynamically refine RTI drafts and legal translations using live Gemini AI models!

---

## 📊 Evaluation Matrix Alignment

| Evaluation Criteria | CivicShield AI Implementation Details |
| :--- | :--- |
| **Innovation** | Unifies RTI generation, Consumer/Tenant notice drafting, Scheme eligibility matching, and Jargon translation into a single platform with offline-first synthesis & Web Speech accessibility. |
| **Technical Implementation** | Built with React 19 + Vite 6, modular design system, client-side jsPDF renderer, canvas-confetti, local storage case manager, and Gemini API integration. |
| **Feasibility** | Extremely lightweight with zero server maintenance costs. Can be deployed on Vercel / Netlify / GitHub Pages in under 60 seconds. |
| **Scalability** | Extensible data schemas allowing easy addition of new government departments, state laws, and international civic frameworks. |
| **Code Quality** | Clean functional React components, structured data models, semantic HTML, and dedicated CSS variables design system. |
| **Documentation & Presentation** | Embedded **"Judge Deck"** modal, comprehensive README, interactive timeline tracker, and sample pre-loaded case scenarios. |

---

## 📂 Repository Structure

```
oosc/
├── index.html                 # HTML Entry Point & Google Fonts
├── package.json               # Dependencies & Scripts
├── vite.config.js             # Vite Build Configuration
├── README.md                  # Comprehensive Documentation
└── src/
    ├── main.jsx               # React Mounting Point
    ├── App.jsx                # Core App Router & Global State
    ├── index.css              # Dark Slate Aesthetic Design System
    ├── data/
    │   ├── departmentsData.js # RTI Departmental Database
    │   ├── disputesData.js    # Rights Navigation Decision Tree & Laws
    │   ├── schemesData.js     # Welfare Schemes & Eligibility Rules
    │   └── jargonData.js      # Bureaucracy & Legal Dictionary
    ├── services/
    │   ├── aiEngine.js        # Offline Legal Synthesizer & Gemini API
    │   └── pdfGenerator.js    # jsPDF Document Exporter
    └── components/
        ├── Header.jsx         # Navigation, Theme & Key Modal
        ├── RTIAgent.jsx       # RTI Application Drafting Component
        ├── RightsNavigator.jsx# Dispute Resolver & Voice Assistant
        ├── SchemeEligibility.jsx# Welfare Benefit Matcher Component
        ├── FormFiller.jsx     # Legal Demand Notice Studio Component
        ├── JargonBuster.jsx   # Plain Language Translator Component
        ├── CaseDashboard.jsx  # Case Timeline & Tracker Component
        └── JudgePresentationModal.jsx # Hackathon Judge Pitch Deck
```

---

## 🛡️ License

This project is built for the **OOSC Hackathon** under the MIT License.
