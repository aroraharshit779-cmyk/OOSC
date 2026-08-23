export const DISPUTES_CATEGORIES = [
  {
    id: "tenant",
    title: "Tenant & Rental Disputes",
    icon: "Home",
    description: "Security deposit withholding, illegal eviction threats, maintenance disputes, rent hikes.",
    topics: [
      {
        id: "tenant-deposit",
        title: "Landlord Withholding Security Deposit",
        lawRef: "Model Tenancy Act / Rent Control Act & Indian Contract Act (Sec 73/74)",
        severity: "High",
        summary: "Landlord refuses to return security deposit after lease completion without valid itemized damage proof.",
        keyRights: [
          "Landlord must return deposit within 30 days of vacating or as specified in agreement.",
          "Deductions are only permitted for actual damage beyond normal wear and tear with receipts/invoices.",
          "Landlord cannot arbitrarily deduct painting charges unless explicitly written in agreement.",
          "Tenant is entitled to interest (typically 12% p.a.) for unlawful delay in deposit refund."
        ],
        actionSteps: [
          { step: 1, action: "Send formal Legal Demand Notice via Registered Post AD / Email giving 15 days deadline." },
          { step: 2, action: "Gather evidence: Rent agreement, bank transfer receipts, vacating photos/video, WhatsApp chats." },
          { step: 3, action: "File a complaint in Rent Authority / Small Causes Court or Consumer Forum for Deficiency of Service (if rented via commercial agency)." },
          { step: 4, action: "File Summary Suit under Order 37 of Civil Procedure Code (CPC) for recovery of money." }
        ],
        formTemplateId: "notice-tenant-deposit"
      },
      {
        id: "tenant-eviction",
        title: "Illegal Eviction / Threat of Locking Out",
        lawRef: "Specific Relief Act Sec 6 & Transfer of Property Act Sec 106",
        severity: "Critical",
        summary: "Landlord threatening to lock tenant out, cut off electricity/water, or force eviction without notice.",
        keyRights: [
          "Landlord CANNOT forcibly evict tenant or cut essential utilities (water, electricity).",
          "Landlord must issue statutory written notice (15 to 30 days) as per agreement.",
          "Even after lease expiry, landlord must obtain order from Rent Controller; self-help eviction is illegal.",
          "Disconnection of utilities is a criminal act under local Rent Control Acts."
        ],
        actionSteps: [
          { step: 1, action: "Immediately lodge Police Complaint at local police station for illegal intimidation & criminal trespass." },
          { step: 2, action: "Submit representation to Electricity Board & Water Board to restore disconnected utility." },
          { step: 3, action: "Approach Civil Court for Injunction Order restraining landlord from disturbing peaceful possession." }
        ],
        formTemplateId: "notice-illegal-eviction"
      }
    ]
  },
  {
    id: "consumer",
    title: "Consumer Rights & Fraud",
    icon: "ShoppingBag",
    description: "Defective electronics/vehicles, fake products, service delays, warranty refusal, airline cancellation refunds.",
    topics: [
      {
        id: "consumer-defect",
        title: "Defective Product & Refusal of Refund / Replacement",
        lawRef: "Consumer Protection Act, 2019 (Sec 2(11) & Sec 39)",
        severity: "Medium",
        summary: "Company or e-commerce seller sold a defective or fake product and refuses refund or warranty claim.",
        keyRights: [
          "Right to Replacement or Full Refund if product has manufacturing defect.",
          "E-commerce platforms are liable under Consumer Protection (E-Commerce) Rules, 2020.",
          "Refusal to honor warranty during valid warranty period constitutes unfair trade practice.",
          "Consumer can claim compensation for mental agony and litigation costs."
        ],
        actionSteps: [
          { step: 1, action: "Raise grievance on National Consumer Helpline (NCH) Portal (Consumer Helpline 1915 or edaakhil.nic.in)." },
          { step: 2, action: "Issue pre-litigation Legal Notice to company giving 15-day rectification window." },
          { step: 3, action: "File online complaint on e-Daakhil (District Consumer Redressal Commission) for claims up to ₹50 Lakhs." }
        ],
        formTemplateId: "notice-consumer-defect"
      },
      {
        id: "consumer-service",
        title: "Deficiency of Service (Telecom, Real Estate, Flights, Medical)",
        lawRef: "Consumer Protection Act 2019 Sec 2(11)",
        severity: "High",
        summary: "Service provider failed to deliver promised service, cancelled booking without refund, or engaged in negligence.",
        keyRights: [
          "Right to compensation for financial loss caused by deficiency of service.",
          "Airlines must provide alternative flight or full refund for unannounced cancellation under DGCA CAR rules.",
          "Real estate developers must pay interest for delayed flat possession under RERA Act."
        ],
        actionSteps: [
          { step: 1, action: "Document service failure: Emails, booking confirmation, ticket details, call recordings." },
          { step: 2, action: "Send formal Legal Demand Notice claiming refund + 18% interest + compensation." },
          { step: 3, action: "File complaint before District Consumer Commission / RERA Authority." }
        ],
        formTemplateId: "notice-consumer-service"
      }
    ]
  },
  {
    id: "workplace",
    title: "Workplace & Employment Rights",
    icon: "Briefcase",
    description: "Unpaid salary, withheld Experience Letter / NOC, illegal salary deductions, PF non-deposit.",
    topics: [
      {
        id: "workplace-salary",
        title: "Unpaid Salary & Final Settlement (F&F) Withholding",
        lawRef: "Payment of Wages Act 1936 & Industrial Disputes Act / Companies Act",
        severity: "High",
        summary: "Employer withholding monthly salary or Full & Final (F&F) settlement post-resignation.",
        keyRights: [
          "F&F settlement must be paid within 7 working days to 30 days of last working day.",
          "Employer cannot arbitrarily deduct salary without written policy agreement and consent.",
          "Withholding Relieving Letter / Experience Certificate is an unlawful trade practice.",
          "Unpaid salary is a debt owed by company; directors can be held accountable."
        ],
        actionSteps: [
          { step: 1, action: "Send formal Legal Demand Notice via Email and Registered Post AD to HR & Directors." },
          { step: 2, action: "File complaint on Labor Commissioner Portal / Samadhan Portal under Payment of Wages Act." },
          { step: 3, action: "File complaint with Ministry of Corporate Affairs (MCA) / NCLT Section 9 for insolvency if unpaid > 1 Lakh." }
        ],
        formTemplateId: "notice-workplace-salary"
      },
      {
        id: "workplace-pf",
        title: "PF (Provident Fund) Deducted but Not Deposited",
        lawRef: "Employees' Provident Funds and Miscellaneous Provisions Act, 1952 (Sec 14)",
        severity: "Critical",
        summary: "Employer deducted EPF from employee salary but failed to deposit it into EPFO account.",
        keyRights: [
          "Non-deposit of PF deducted from salary is a Cognizable Criminal Offense (Criminal Breach of Trust under IPC 406/409).",
          "EPFO can initiate recovery proceedings and arrest defaulting employers.",
          "Employee is entitled to full interest credit once recovered."
        ],
        actionSteps: [
          { step: 1, action: "Download EPF Passbook from EPFO Member Portal showing missing monthly deposits." },
          { step: 2, action: "File online complaint on EPFiGMS (EPFO Grievance Management System)." },
          { step: 3, action: "File formal complaint with Regional Provident Fund Commissioner (RPFC)." }
        ],
        formTemplateId: "notice-workplace-pf"
      }
    ]
  },
  {
    id: "civic",
    title: "Civic Utilities & Public Services",
    icon: "ShieldAlert",
    description: "Potholes, delayed passport/certificates, street light failures, water pollution, municipal inaction.",
    topics: [
      {
        id: "civic-pothole",
        title: "Pothole & Dangerous Road Maintenance Negligence",
        lawRef: "Motor Vehicles Amendment Act Sec 198A & Municipal Corporation Acts",
        severity: "Medium",
        summary: "Road contractor or municipal body failed to repair dangerous roads resulting in accidents or damage.",
        keyRights: [
          "Designated road authorities are legally liable for maintaining roads to safety standards.",
          "Section 198A of MV Act holds road authorities liable for failure to comply with safety standards.",
          "Citizens can claim compensation for vehicle damage or injury caused by road defects."
        ],
        actionSteps: [
          { step: 1, action: "Photograph/Video record the exact location with geo-coordinates and vehicle damage." },
          { step: 2, action: "Lodge public grievance on CPGRAMS (pgportal.gov.in) and State Municipal Portal." },
          { step: 3, action: "File RTI seeking road tender agreement, maintenance log, and contractor inspection details." }
        ],
        formTemplateId: "notice-cpgrams-civic"
      }
    ]
  }
];
