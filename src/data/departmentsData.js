export const DEPARTMENTS_DATA = [
  {
    id: "mrd",
    name: "Ministry of Road Transport and Highways (MoRTH) / National Highways Authority",
    category: "Infrastructure & Roads",
    pioAddress: "Central Public Information Officer, MoRTH, Transport Bhawan, 1 Parliament Street, New Delhi - 110001",
    feeAmount: 10,
    paymentModes: ["Postal Order", "Demand Draft", "RTI Online Portal"],
    sampleQueries: [
      "Status of road repair / pothole fixing work on Highway NH-44",
      "Sanctioned budget and expenditure on local road project",
      "Tender allocation details and contractor penalty records"
    ]
  },
  {
    id: "mca",
    name: "Ministry of Corporate Affairs (MCA) / Registrar of Companies",
    category: "Business & Commerce",
    pioAddress: "CPIO, Ministry of Corporate Affairs, A Wing, Shastri Bhawan, Rajendra Prasad Road, New Delhi - 110001",
    feeAmount: 10,
    paymentModes: ["Postal Order", "RTI Online"],
    sampleQueries: [
      "Company registration status and active director details",
      "Investor grievance status against unregistered entity"
    ]
  },
  {
    id: "mha",
    name: "Ministry of Home Affairs / State Police Headquarters",
    category: "Law & Order / Public Safety",
    pioAddress: "CPIO, Ministry of Home Affairs, North Block, New Delhi - 110001 / State Police HQ RTI Cell",
    feeAmount: 10,
    paymentModes: ["Court Fee Stamp", "Postal Order", "RTI Online"],
    sampleQueries: [
      "Status of FIR investigation / Case diary updates",
      "Action taken report on police complaint filed 30+ days ago",
      "Verification status of Passport / Background Check application"
    ]
  },
  {
    id: "municipal",
    name: "Municipal Corporation / Urban Local Body (ULB)",
    category: "Civic Utilities & Sanitation",
    pioAddress: "Public Information Officer, Office of the Municipal Commissioner, Town Hall / Civic Center",
    feeAmount: 10,
    paymentModes: ["Court Fee Stamp", "Cash at Counter", "Postal Order"],
    sampleQueries: [
      "Property tax assessment calculation sheet and trade license status",
      "Sanitation schedule, garbage collection logs, and street lighting maintenance records",
      "Building plan approval status and illegal construction inspection report"
    ]
  },
  {
    id: "revenue",
    name: "Department of Revenue / Revenue Divisional Office (Tahsildar)",
    category: "Land & Property Rights",
    pioAddress: "CPIO / Assistant PIO, Office of the District Collector / Revenue Divisional Officer",
    feeAmount: 10,
    paymentModes: ["Court Fee Stamp", "Treasury Challan", "Postal Order"],
    sampleQueries: [
      "Land title mutation status, Khasra/Khatauni land record verification",
      "Caste Certificate / Income Certificate application processing delay reason",
      "Encroachment removal action report on public land"
    ]
  },
  {
    id: "education",
    name: "Department of Higher Education / State Education Board / University",
    category: "Education & Examinations",
    pioAddress: "CPIO, Office of Controller of Examinations / Directorate of Higher Education",
    feeAmount: 10,
    paymentModes: ["Postal Order", "Demand Draft"],
    sampleQueries: [
      "Evaluation marksheets, answer sheet re-verification logs",
      "RTE (Right to Education) 25% quota school admission seat allocation matrix",
      "Scholarship disbursal delay reason and fund status"
    ]
  },
  {
    id: "health",
    name: "Department of Health & Family Welfare / District Chief Medical Office",
    category: "Healthcare & Public Hospitals",
    pioAddress: "CPIO, Office of Chief Medical Officer (CMO) / District Hospital Superintendent",
    feeAmount: 10,
    paymentModes: ["Court Fee Stamp", "Postal Order"],
    sampleQueries: [
      "Availability of essential medicines and diagnostic equipment in District Hospital",
      "Ayushman Bharat empanelled hospital claim rejection reasons",
      "Post-mortem report / Medical audit report on hospital negligence complaint"
    ]
  },
  {
    id: "pds",
    name: "Department of Food & Civil Supplies (PDS / Ration)",
    category: "Welfare & Rationing",
    pioAddress: "CPIO / District Supply Officer, Department of Food & Civil Supplies",
    feeAmount: 10,
    paymentModes: ["Court Fee Stamp", "Postal Order"],
    sampleQueries: [
      "Ration Card application processing status and pending queue position",
      "Monthly grain allocation and stock register inspection records of Fair Price Shop",
      "Reasons for deletion of beneficiary name from BPL Ration List"
    ]
  }
];

export const RTI_LAWS_SUMMARY = {
  actName: "Right to Information Act, 2005 (Act No. 22 of 2005)",
  timelines: [
    { time: "30 Days", event: "Standard response timeline for CPIO to provide requested information" },
    { time: "48 Hours", event: "Mandatory timeline if the information concerns the life or liberty of a person" },
    { time: "35 Days", event: "Response timeline if application is transferred to an Assistant PIO" },
    { time: "30 Days from expiration", event: "Window to file 1st Appeal to First Appellate Authority (FAA) if no response or unsatisfactory answer" }
  ],
  keySections: [
    { section: "Section 6(1)", desc: "Right to request information in writing or electronically with prescribed fee." },
    { section: "Section 6(3)", desc: "Mandatory duty of PIO to transfer application within 5 days if held by another authority." },
    { section: "Section 7(1)", desc: "Requirement to supply info within 30 days or 48 hours for life/liberty." },
    { section: "Section 19(1)", desc: "Provision for 1st Appeal if citizen is aggrieved by decision of CPIO." },
    { section: "Section 20", desc: "Penalty of ₹250 per day (up to ₹25,000) on CPIO for refusing application or delaying info." }
  ]
};
