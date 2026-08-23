export const SCHEMES_DATA = [
  {
    id: "ayushman-bharat",
    title: "Ayushman Bharat - PM Jan Arogya Yojana (PM-JAY)",
    category: "Healthcare",
    targetAudience: "Low-income families, BPL card holders, rural workers",
    maxIncomeLimit: 300000, // Annual household income limit in INR
    ageRange: [0, 100],
    benefit: "Free health insurance coverage up to ₹5,00,000 per family per year for secondary and tertiary hospitalization in empaneled public & private hospitals.",
    keyCriteria: [
      "Family listed in SECC 2011 (Socio-Economic Caste Census) database or active RSBY card holder",
      "Occupational criteria: Kutcha house, no adult male member aged 16-59, disabled member, landless manual casual labor",
      "No member drawing salary from government or paying income tax"
    ],
    documentsRequired: [
      "Aadhaar Card",
      "Ration Card / BPL Card / Family ID",
      "Mobile Number linked with Aadhaar",
      "Income Certificate / SECC verification slip"
    ],
    officialPortal: "https://pmjay.gov.in",
    applicationSteps: [
      "Visit nearest Ayushman Mitra at empaneled hospital or Common Service Centre (CSC).",
      "Provide Aadhaar card and Ration card for instant e-KYC verification.",
      "Receive digital PM-JAY Golden Card for cashless treatment."
    ]
  },
  {
    id: "pm-kisan",
    title: "PM Kisan Samman Nidhi (PM-KISAN)",
    category: "Agriculture & Farmers",
    targetAudience: "Small and marginal farmers holding cultivable land",
    maxIncomeLimit: 500000,
    ageRange: [18, 80],
    benefit: "Direct income support of ₹6,000 per year in three equal installments of ₹2,000 transferred directly to bank accounts.",
    keyCriteria: [
      "Landholding farmer family with cultivable land in their name in revenue records",
      "Exclusions: Institutional landholders, government employees, income tax payers, retired pensioners receiving > ₹10,000/month"
    ],
    documentsRequired: [
      "Land Ownership Documents (Khasra / Khatauni / Jamabandi)",
      "Aadhaar Card (Mandatory for e-KYC)",
      "Bank Account details linked with Aadhaar (DBT enabled)",
      "Active Mobile Number"
    ],
    officialPortal: "https://pmkisan.gov.in",
    applicationSteps: [
      "Self-register on PM-Kisan Portal under 'New Farmer Registration' or visit CSC.",
      "Upload land record document and enter bank e-KYC.",
      "Verification by State Nodal Officer / District Revenue Officer."
    ]
  },
  {
    id: "pmay-urban",
    title: "Pradhan Mantri Awas Yojana (PMAY-Urban & Gramin)",
    category: "Housing & Shelter",
    targetAudience: "Homeless, EWS (Economically Weaker Section) & LIG (Low Income Group)",
    maxIncomeLimit: 600000,
    ageRange: [21, 70],
    benefit: "Financial subsidy up to ₹2.67 Lakhs on home loan interest (Credit Linked Subsidy) or direct construction grant of ₹1.2 to ₹2.5 Lakhs.",
    keyCriteria: [
      "Beneficiary family should not own a pucca house anywhere in India in their name or any family member's name",
      "EWS household annual income up to ₹3 Lakhs; LIG income between ₹3 Lakhs to ₹6 Lakhs",
      "Female ownership or co-ownership of the house is mandatory for new constructions"
    ],
    documentsRequired: [
      "Aadhaar Card of all family members",
      "Income Certificate / Salary Slip / ITR",
      "Proof of Land ownership or Allotment letter",
      "Affidavit certifying no prior pucca house ownership",
      "Bank Account details"
    ],
    officialPortal: "https://pmaymis.gov.in",
    applicationSteps: [
      "Apply online through PMAY portal under 'Citizen Assessment' or through empaneled Bank for CLSS loan.",
      "Site inspection and geotagging by municipal surveyor.",
      "Direct Fund Transfer (DBT) released in stages based on construction progress."
    ]
  },
  {
    id: "pm-svanidhi",
    title: "PM SVANidhi - Micro Credit Scheme for Street Vendors",
    category: "Micro-Business & Urban Livelihood",
    targetAudience: "Street vendors, hawkers, daily wage micro-entrepreneurs",
    maxIncomeLimit: 250000,
    ageRange: [18, 65],
    benefit: "Collateral-free working capital loan starting at ₹10,000 up to ₹50,000 with 7% interest subsidy and cashback on digital transactions.",
    keyCriteria: [
      "Vendors possessing Certificate of Vending / Identity Card issued by Urban Local Bodies (ULBs)",
      "Vendors surveyed in ULB identification survey but not issued vending certificate",
      "Vendors from surrounding peri-urban/rural areas vending in geographical limits of ULBs"
    ],
    documentsRequired: [
      "Certificate of Vending / Vending ID / Letter of Recommendation (LoR)",
      "Aadhaar Card linked to Bank Account",
      "Voter ID / Bank Passbook copy"
    ],
    officialPortal: "https://pmsvanidhi.mohua.gov.in",
    applicationSteps: [
      "Apply via PM SVANidhi App or nearest Banking Correspondent / CSC.",
      "Choose preferred Bank or Microfinance Institution.",
      "Instant digital loan sanction and disbursement within 7 days."
    ]
  },
  {
    id: "post-matric-scholarship",
    title: "Post-Matric Scholarship for SC / ST / OBC / Minorities",
    category: "Education & Youth",
    targetAudience: "Students studying in Class 11, 12, ITI, Diploma, Graduation, Post-Graduation",
    maxIncomeLimit: 250000,
    ageRange: [15, 35],
    benefit: "100% compulsory non-refundable fee waiver + monthly maintenance allowance up to ₹13,500 per academic year.",
    keyCriteria: [
      "Student must belong to SC/ST/OBC/EBC/Minority category",
      "Annual family income must not exceed ₹2.5 Lakhs (₹1.5 Lakhs for OBC in certain states)",
      "Studying in recognized Government or AICTE/UGC approved institution"
    ],
    documentsRequired: [
      "Caste Certificate issued by competent authority (Tahsildar / SDO)",
      "Income Certificate (Valid for current financial year)",
      "Marksheet of previous qualifying examination (Class 10th / 12th / Degree)",
      "College Admission Fee Receipt & Bonafide Certificate",
      "Aadhaar-seeded Bank Account passbook"
    ],
    officialPortal: "https://scholarships.gov.in (National Scholarship Portal)",
    applicationSteps: [
      "Register on National Scholarship Portal (NSP) with Aadhaar OTR.",
      "Fill scholarship application form and upload scanned documents.",
      "Verification by Institute Nodal Officer, followed by District Welfare Officer."
    ]
  }
];
