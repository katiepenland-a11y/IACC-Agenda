/**
 * GDHF 2026 Knowledge Hub: session change request form.
 *
 * Run once: script.google.com > New project > paste this file > Save > Run "createChangeRequestForm".
 * Approve the permission prompt (it creates one Google Form and one Google Sheet in your Drive).
 * The links are printed in the Execution log when it finishes.
 */
var SESSIONS = [
    "Welcome & Opening",
    "Beyond the Pilot: Establishing Evidence for Frontline AI Tools",
    "Building AI-Native Health Systems: Lessons from Rwanda and India",
    "Featured Lightning Talks: System, Integral Global Health, SenseCare",
    "Driving Long-term Health Impact: Sustainable Business Models in Digital Health",
    "Digitally Enabled Primary Healthcare: Shaping the Future of Health Systems",
    "Surgery, Global Health’s Missing Middle: How AI Can Help Close the Training and Research Gap",
    "Fondation Pierre Fabre: Lightning Talk & Exhibition Opening",
    "Ministerial Program: Trusted Digital Health and AI Cooperation",
    "High-Level Policy Dialogue: What Governments Must Get Right Before 2030",
    "From investment to impact: A new digital health and AI investment classification framework",
    "From Framework to Field: Evaluating AI Hands-On",
    "Orchestrating High-Volume Health Financing Analytics in Indonesia via DHIS2 and BAO Analytics Platform",
    "Beyond the Sketch Map: Using GIS Analysis to Strengthen Immunization Microplanning in Indonesia",
    "Interdisciplinary teaching experience of technology application and digital health transformation for undergraduate medical students",
    "Building Interoperable Clinical Decision Support Systems within Digital Public Infrastructure: A Roadmap for Scalable Healthcare",
    "Health Providers' Attitudes Towards AI-Enabled Health Innovations and Their Influence on Scaling Beyond Pilot Implementation in LMICs: A Rapid Systematic Review",
    "Lessons Learnt from Designing Digital Health Intervention for Low and Middle Income Countries - A Case Study of EHR Deployment in 102 Primary Healthcare Centres in Lagos State, Nigeria",
    "Women in Business, Women in Technology: Bridging the Digital Divide in Community-Based Pharmaceutical Access in Nigeria",
    "From community to action: empowering community health workers through digital learning",
    "Mitigating System Paralysis and Data Cleansing Risks in Legacy HIS Modernization: A Hybrid openEHR and HL7 FHIR Implementation via 5-Pillars-by-Design",
    "Accrediting the Future: A Cross-Country Dialogue on Pharmacy CPD Policy in Asia and Africa",
    "What Does It Take to Deploy Generative AI Safely for Youth Mental Health in Low-Resource Settings? Evidence and Open Questions from BraveHeart AI",
    "What Does Mental Health Care Look Like When There Are No Mental Health Services?",
    "A lightweight safety check for clinical AI in small hospitals: hematology triage thresholds as a digital health governance signal",
    "Integrating climate data into a digital emergency platform for maternal and newborn care in Kenya: what a null result taught us",
    "Evaluating AI-Driven Decision-Support Systems for Outbreak Surveillance Under Resource Constraints",
    "From Global Evidence to a Co-Designed Competency-Based Curriculum: Strengthening Health Workforce Capacity for Responsible AI in Health in Low-Resource Settings",
    "Mamawell AI: Embedding Crisis Safeguards into a Generative AI Mental Health Companion on WhatsApp",
    "Beyond Accuracy: The Novel P3-EQ Framework for Evaluating Consumer-Facing Artificial Intelligence in Assessing Geographically Diverse Risks",
    "Funding Environmental AMR Mitigation through Digital MRV and Carbon Markets in LMICs",
    "Decoding cardiac \"languages\" with large language models",
    "Bridging the Maternal Care Gap Through mHealth, AI, and Provider Engagement: Insights from the GAIN MHI Experience in Lebanon",
    "Bringing Mental Health Forward: African AI Innovations in Screening, Support and Care Pathways",
    "What Does Successful AI Adoption Look Like in African Health Systems?",
    "When Community Knowledge Becomes the Dataset: Lived Experience as Technical Evidence in AI-Powered Digital Mental Health",
    "Reimagining Mental Health Support Through AI-Based Digital Platforms: User Experience and Effectiveness",
    "The Price of Representativeness: Costing Nationally Representative Mobile Phone Surveys in Six Countries",
    "Strengthening Supply Chain Resilience Through Sustainable Financing of Digital Supply Chain Information Systems",
    "From Fragmented to Unified: Leveraging Free and Open-Source Tools to Standardize AMR Data for National Surveillance in WHONET",
    "Gastric Cancer Pathway Adherence in a Regional Program in Southwestern Colombia: A Cohort-Scale Implementation Study",
    "From Fragmentation to Ownership: Malawi’s Digital Health Transformation",
    "Inside the AI Commons: What We Have Built and What Comes Next",
    "South-South Collaboration for Digital Health and AI: Why It Matters, How It Works, and What It Takes",
    "Edge AI for Impact: Bringing Intelligence Closer to People",
    "Launching WHO SMART Guidelines Implementation Support Tools and Resources",
    "Past the Hype: What Does It Take to Run People-centred AI in Government Health Systems?",
    "From Black Box to Open Weights: Empowering Global Health Innovation with Open Models",
    "Digital Governance for Maternal and Child Health: Leveraging Digital Public Infrastructure for Accountable, Integrated and Scalable Government Systems",
    "World Diabetes Foundation, co-hosted by the World Bank – FHIR Adoption in LMICs: Country Experiences in Connected Primary Care",
    "Launching the AI Collaborative: Health - a new partnership to advance responsible AI for stronger health systems in sub-Saharan Africa",
    "From Roadmap to Financing: Aligning Partner Investment in National Digital Health",
    "AI for Mortality Surveillance and CRVS: Strengthening Mortality Data Across Africa and Southeast Asia",
    "‘Phone Wali Didi se Poocho’ (in Hindi it means ask the elder sister): Integrating Generative AI into Community Maternal Health Systems",
    "Effectiveness of automated reminders and follow-up messages on post-discharge neonatal follow-up by community health workers",
    "A Production-Ready FHIR Interoperability Architecture for Integrating Community-Based Immunization Records into Indonesia's National Health Platform",
    "Advancing Data Sovereignty for Equitable Digital Transformation in Health Systems",
    "Malawi’s Digital Health Transformation: Governance and Digital Public Infrastructure for a Sustainable Health Ecosystem in a New Development Era",
    "Scaling High-Risk Pregnancy Care in India: How a ‘tech-plus-touch’ Model Combining Classroom Training, LMS and AI-Powered WhatsApp Support Strengthened Frontline Health Workers Across Two States in India",
    "Does clinical decision-support change facility-level resource use? Evidence from Burkina Faso and implications for financing sustainability",
    "Artificial Intelligence-Based Prediction of Opportunistic Infections Among Patients on Antiretroviral Therapy in Resource-Constrained Settings",
    "The Excel problem: What 15 years of digital health investment didn't fix",
    "From Policy Gaps to Digital Solutions: Using AI and Culturally Tailored Tools to Strengthen Maternal Heat Adaptation in India",
    "Market scoping and impact modeling for “best buys” in health innovation: an interactive workshop to validate top innovation priorities",
    "Safety by Design: A Practical Method for Building Responsible Generative AI in Low-Resource Health Settings",
    "Building Capacity for Interoperability: the AeHIN Community of Interoperability Labs",
    "Reset Before You Scale: Re-Engineering a Digital Health Organization to Reduce Founder Dependence and Hold Quality",
    "MaHealthBiasAudit: A Framework for Detecting, Attributing, and Mitigating Cross-Lingual Bias in Maternal-Health for Global South",
    "Data Curation, Not Model Scale: Building a Culturally Grounded Clinical Knowledge Base for Substance Use Support in West African Pidgin",
    "Quantifying Data Invisibility in the Global Digital Health Monitor 2023: Geographic Distribution, Socioeconomic Correlates, and Contextual Validity of Maturity Assessments in Africa",
    "From Registry to National Digital Infrastructure: Twelve Years of Scaling Pakistan's Electronic Immunization Registry",
    "FRONTLINE AI",
    "AI Is Listening in the Wrong Language: How Lived Experience Fixed the Dataset That Clinical AI Could Never Build",
    "Securing the Signal: A Threat-Model and Safeguard Architecture for AI-Driven Trauma Detection Systems in LMIC Health Settings",
    "From data quality to digital health intelligence: building a community health data ecosystem in Burkina Faso",
    "Sustainable Internet Connectivity to Reach Last-Mile Communities: How the Digital Health Impact Accelerator (DHIA) is Supporting Country-Led Digital Health Transformation in Zambia",
    "From Data to Action: Co-creating Climate-Health Intelligence for Resilient Health Systems",
    "Integration of ICD-11 into Electronic Health Records: Results of the Chilean National Pilot Scheme",
    "ENTERA: An Equity-Centered Digital Health Framework for Bilingual Breast Cancer Education and AI-Enabled Navigation Among Latina Women in Washington, D.C.",
    "Why Digital Health in Primary Care Starts With People, Not Platforms",
    "Designing for Silence: Building Beep Health for a Country Where Mental Health Isn't Discussed",
    "Integrating an AI-powered Clinical Interaction Platform in a resource-constrained setting: patients’ perceptions and concerns",
    "A Human-Centered Framework for Evaluating Voice AI for Health in Low-Resource Settings",
    "Scaling Digital Claims Management for Universal Health Coverage: Evidence and Policy Perspectives from Ghana and Rwanda",
    "Strategic Pillars to enable AI scale up: What should Governments and health systems get right early on?",
    "Youth Voices for People‑Centered Digital Transformation of Health Systems",
    "Introducing the Open Health Stack Software Foundation: Shaping the Future of Standards-Based Global Digital Health Innovation Together",
    "Integrated Digitization of Health Campaigns: Multi-Country M&E Results",
    "Cross-Region Lessons from Telemedicine Implementations",
    "Who Pays for Digital Health? Rethinking Financing and Partnerships in a Post-ODA Era",
    "Pacific Digital Health Academy: A Regional Model for Workforce Development and Sustainable Digital Transformation",
    "Leveraging DPIs for Digital Health Wallets: Planning for Resilience and Interoperability",
    "Rationalising digital health architecture under aid cuts: a government-owned method from Malawi, Cambodia, and Eswatini",
    "Closing Plenary"
];

function createChangeRequestForm() {
  var form = FormApp.create('GDHF 2026 Knowledge Hub: session change request');
  form.setDescription(
    'Use this form to ask for a correction or change to your session as it appears on the ' +
    'GDHF 2026 Knowledge Hub (https://www.gdhf.digital/knowledge-hub).\n\n' +
    'Please send one request per session. Simple corrections such as names, job titles, ' +
    'affiliations and spelling are usually made within one working day. Larger changes and ' +
    'removal requests are reviewed by the GDHF team first.'
  );
  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage(
    'Thank you. Your request has been received and will be reviewed. ' +
    'Corrections are usually live on the Knowledge Hub within one working day.'
  );

  form.addTextItem().setTitle('Your name').setRequired(true);
  form.addTextItem().setTitle('Your organisation and job title').setRequired(false);
  form.addMultipleChoiceItem()
    .setTitle('Your role in the session')
    .setChoiceValues(['Speaker', 'Moderator', 'Session organiser',
                      'Requesting on behalf of a speaker'])
    .showOtherOption(true)
    .setRequired(true);

  form.addListItem()
    .setTitle('Session')
    .setHelpText('Pick the session exactly as it is titled on the Knowledge Hub.')
    .setChoiceValues(SESSIONS)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('What would you like to change?')
    .setChoiceValues([
      'Speaker names, job titles or affiliations',
      'Session title',
      'Summary',
      'Key takeaways',
      'Open questions for the field',
      'Tags (track, topic or region)',
      'Recording or transcript link',
      'Remove this session from the Knowledge Hub'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Current wording')
    .setHelpText('Copy the exact text from the Knowledge Hub that you want changed, so we can find it. Leave blank for a removal request.')
    .setRequired(false);
  form.addParagraphTextItem()
    .setTitle('Requested change')
    .setHelpText('Write the new wording, or describe the change you need.')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Anything else we should know?')
    .setRequired(false);
  form.addCheckboxItem()
    .setTitle('Confirmation')
    .setChoiceValues(['I am part of this session, or I am authorised to request changes on behalf of someone who is.'])
    .setRequired(true);

  // Response sheet, plus a log tab the weekday automation writes to.
  var ss = SpreadsheetApp.create('GDHF 2026 Knowledge Hub: change requests');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  var log = ss.insertSheet('Processing log');
  log.appendRow(['Submitted (timestamp from the response)', 'Email', 'Session', 'Request type',
                 'Status', 'Change made / reason', 'Processed at']);
  log.setFrozenRows(1);
  log.getRange('A1:G1').setFontWeight('bold');
  log.getRange('E2:E1000').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Applied', 'Needs approval', 'Approved', 'Rejected', 'Done'], true)
      .setAllowInvalid(false).build());
  var help = ss.insertSheet('How this works');
  help.getRange('A1:A6').setValues([
    ['Each weekday the Knowledge Hub automation reads new rows in "Form Responses 1" and writes one row per request to "Processing log".'],
    ['Status "Applied": a simple correction (names, titles, affiliations, spelling, tags) was made on the Knowledge Hub.'],
    ['Status "Needs approval": a removal, a rewrite of the summary, takeaways or questions, a new link, or anything unclear. Change it to "Approved" or "Rejected".'],
    ['On the next run, "Approved" rows are applied and marked "Done"; "Rejected" rows are left alone.'],
    ['Edit the "Change made / reason" cell on a "Needs approval" row to adjust what will be applied.'],
    ['Do not rename the tabs or reorder the columns: the automation finds them by name and position.']
  ]);
  help.setColumnWidth(1, 900);

  Logger.log('Form (share this with speakers): ' + form.getPublishedUrl());
  Logger.log('Form editor: ' + form.getEditUrl());
  Logger.log('Response sheet: ' + ss.getUrl());
}
