export const PROFILE = {
  fullName: 'Frances Lian Cedillo',
  title: 'Aspiring IT Professional',
  tagline: 'Technical Support, IT Operations & Visual Design',
  objective:
    'To build a fulfilling career by leveraging my abilities and determination, contributing to impactful projects while consistently advancing my knowledge and expertise.',
  portraitPath: './assets/Aresumepic.png',
  resumePdfPath: './assets/aistudio/2026_UPDATED_RESUME_-_CEDILLO_b8676dd1.pdf',
  contact: {
    phones: ['0995-388-0254', '0945-561-7661'],
    email: 'cedillolian04@gmail.com',
    address: '443 Sta. Catalina Ext., Brgy. Holy Spirit, Quezon City 1127',
    cityShort: 'Quezon City, Metro Manila',
  },
  proofMetrics: [
    {
      value: '6 Semesters',
      label: "Consecutive President's Lister",
      context: 'Polytechnic University of the Philippines (3 Years)',
    },
    {
      value: 'NCII & NCIII',
      label: 'TESDA National Certificates',
      context: 'Computer System Servicing & Visual Graphic Design',
    },
    {
      value: '2 IT OJTs',
      label: 'Enterprise & Government',
      context: 'Concentrix UP Technohub & Commission on Audit',
    },
    {
      value: '3+ Years',
      label: 'Operations & Service Record',
      context: 'Customer support, inventory logs & shift reporting',
    },
  ],
};

export const EXPERIENCES = [
  {
    id: 'concentrix-ojt',
    period: '04/06/2026 - 06/02/2026',
    role: 'On-the-Job Training — IT Operations',
    organization: 'Concentrix UP Ayala Technohub',
    location: 'G/F Building D, UP AyalaLand Technohub, Commonwealth Ave., Diliman, Quezon City',
    category: 'it',
    categoryLabel: 'IT Operations',
    summary:
      'Supported enterprise workstation deployment, OS reimaging, LAN setup, BIOS configuration, and IT asset inventory across daily operations.',
    highlights: [
      'Provided technical support for hardware, software, network, and peripheral-related issues.',
      'Performed computer reimaging, operating system configuration, software installation, hardware diagnostics, and preventive maintenance.',
      'Assisted in IT equipment deployment, retrieval, replacement, troubleshooting, BIOS configuration, and LAN connectivity setup.',
      'Installed and updated enterprise applications, drivers, and IT management tools including Microsoft Office, Java, BigFix, Citrix, and Qfinity.',
      'Supported IT asset management through inventory monitoring, barcode labeling, serial number recording, and equipment documentation.',
    ],
    tools: ['BigFix', 'Citrix', 'Qfinity', 'Microsoft Office', 'Java', 'BIOS / LAN Setup'],
  },
  {
    id: 'coa-ojt',
    period: '07/21/2025 - 09/29/2025',
    role: 'On-the-Job Training — Information Technology Office',
    organization: 'Commission on Audit',
    location: 'Commonwealth Avenue, Quezon City, Philippines',
    category: 'it',
    categoryLabel: 'IT Support',
    summary:
      'Delivered hardware and software troubleshooting, computer reformatting, ICT inventory documentation, and basic network setup under data security protocols.',
    highlights: [
      'Provided technical support for hardware and software concerns, including computer reformatting, OS and application installation, troubleshooting, and preventive maintenance.',
      'Assisted with front desk operations, ICT equipment inventory, documentation, and basic network configuration.',
      'Ensured proper handling of equipment and adherence to data security and file confidentiality.',
    ],
    tools: ['OS Reformatting', 'Preventive Maintenance', 'ICT Inventory', 'Network Configuration'],
  },
  {
    id: 'ollopa-tesda',
    period: '11/2024 - 12/2024',
    role: 'Java Programming OJT Experience — TESDA (120 Hours)',
    organization: 'Ollopa LLC',
    location: 'No. 22 Ipil St., Sitio Seville, Quezon City, Philippines',
    category: 'design',
    categoryLabel: 'Design & Documentation',
    summary:
      'Combined creative layout design for letter and video cards with structured Game Design Documents covering mechanics and player experience.',
    highlights: [
      'Designed visual layouts for letter and video cards.',
      'Independently developed comprehensive Game Design Documents detailing game concepts, core mechanics, player experience, and visual elements.',
      'Strengthened both creative composition and structured technical documentation skills.',
    ],
    tools: ['Java (TESDA 120 hrs)', 'Game Design Documents', 'Layout Design'],
  },
  {
    id: 'seven-eleven',
    period: '12/2019 - 03/2023',
    role: 'Sales Area Maintenance',
    organization: '7/11 Moriya Food Enterprises Inc. Franchise',
    location: 'L19 B21 Sampaguita Ave., Mapayapa Village, Pasong Tamo, Quezon City',
    category: 'operations',
    categoryLabel: 'Operations & Service',
    summary:
      'Managed point-of-sale customer service, daily sales reports, shift worksheets, and organized store inventory logs for over three years.',
    highlights: [
      'Handled daily store operations by assisting customers, promoting ongoing deals and special offers, and processing payments accurately.',
      'Prepared daily sales reports, shift worksheets, and inventory logs while maintaining organized store records.',
      'Delivered attentive customer service in a fast-paced retail environment.',
    ],
    tools: ['POS Operations', 'Sales Reporting', 'Inventory Logs', 'Customer Service'],
  },
  {
    id: 'burger-king',
    period: '10/2019 - 12/2019',
    role: 'Service Crew',
    organization: 'Burger King — SM Megamall',
    location: 'Level 2, Building A, SM Megamall, Mandaluyong City, Philippines',
    category: 'operations',
    categoryLabel: 'Customer Service',
    summary:
      'Coordinated front-counter order taking, customer assistance, and kitchen collaboration while upholding hygiene and safety standards.',
    highlights: [
      'Provided friendly customer service by taking orders, assisting customers with their needs, and promoting meal deals and additional items.',
      'Prepared and served food following proper hygiene and safety standards.',
      'Worked closely with kitchen staff to ensure fast, efficient, and quality service.',
    ],
    tools: ['Order Accuracy', 'Team Coordination', 'Hygiene & Safety Standards'],
  },
  {
    id:
      'staffers-immersion',
    period: '02/2019 - 03/2019',
    role: 'Work Immersion',
    organization: 'Staffers Provider of Asia, Inc.',
    location: '926 Gregorio Araneta Ave., Quezon City, Philippines',
    category: 'design',
    categoryLabel: 'Records & Data',
    summary:
      'Digitized physical HR records, scanned employee contracts, and encoded structured records into the company database.',
    highlights: [
      'Assisted with organizing and updating employee contracts, records, and reports.',
      'Digitized physical documents, scanned important files, and encoded information into the database to maintain accurate records.',
    ],
    tools: ['Database Encoding', 'Document Digitization', 'Records Management'],
  },
];

export const EDUCATION = [
  {
    id: 'pup-bsit',
    period: '2026 - Present',
    level: 'College',
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Polytechnic University of the Philippines Main — A. Mabini Campus',
    location: 'Anonas Street, Sta. Mesa, Manila, 1016 Metro Manila',
    status: 'Ongoing',
  },
  {
    id: 'pup-dit',
    period: '2023 - 2026',
    level: 'College',
    degree: 'Diploma in Information Technology',
    institution: 'Polytechnic University of the Philippines — Institute of Technology',
    location: '379 Pureza, Sta. Mesa, Maynila, 1008 Kalakhang Maynila',
    status: 'Graduate',
  },
  {
    id: 'ccp-shs',
    period: '2019',
    level: 'Secondary — Senior High School',
    degree: 'Science, Technology, Engineering, and Mathematics (STEM) Strand',
    institution: 'Central Colleges of the Philippines',
    location: '52 Aurora Blvd, Barangay Doña Imelda, Quezon City, 1113',
    status: 'Graduate',
  },
  {
    id: 'hsn-jhs',
    period: '2017',
    level: 'Secondary — Junior High School',
    degree: 'Junior High School Completion',
    institution: 'Holy Spirit National High School',
    location: 'Sto. Ireneo, Brgy. Holy Spirit, Quezon City',
    status: 'Awarded with Honors',
  },
  {
    id: 'mlq-elem',
    period: '2013',
    level: 'Primary',
    degree: 'Elementary Education',
    institution: 'Manuel Luis Quezon Elementary School',
    location: 'MRB Pilot Area, Commonwealth, Quezon City',
  },
];

export const QUALIFICATIONS = [
  {
    id: 'presidents-lister',
    title: "President's Lister — 3 Consecutive Years (6 Semesters)",
    credentialType: 'Academic Distinction',
    issuer: 'Polytechnic University of the Philippines — Institute of Technology',
    location: '379 Pureza, Sta. Mesa, Maynila',
    summary:
      'Maintained top academic standing across all six semesters of the Diploma in Information Technology program.',
  },
  {
    id: 'ncii-css',
    title: 'NCII Holder — Computer System Servicing',
    credentialType: 'TESDA National Certificate II',
    issuer: 'Kaizen Tech Institute of Manila Inc.',
    location: '1745 Abdon St. corner Remedios Road, Otis, Pandacan, Manila',
    summary:
      'Certified competency in installing and configuring computer systems, setting up computer networks and servers, and maintaining/repairing systems.',
  },
  {
    id: 'nciii-vgd',
    title: 'NCIII Holder — Visual Graphic Design',
    credentialType: 'TESDA National Certificate III',
    issuer: 'High Performance International Academy, Inc.',
    location: '3/F ROL Building, 2133 Taft Avenue, Malate, Manila, 1009',
    summary:
      'Certified competency in developing visual designs for print, digital media, layouts, infographics, and brand communication materials.',
  },
  {
    id: 'java-cert',
    title: 'Certificate of Completion — Java Programming',
    credentialType: 'Vocational Training Certificate',
    issuer: 'Joysis Tech Voc Inc.',
    location: '1 Inda Maria St., Malabon, 1475 Metro Manila',
    summary:
      'Completed formal vocational training covering Java programming fundamentals, object-oriented principles, and application structure.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'it-ops',
    title: 'IT Support & Networking',
    subtitle: 'Hardware, OS deployment, and enterprise operations',
    items: [
      {
        name: 'IT Support & Diagnostics',
        detail: 'Hardware/software installation, computer reimaging, troubleshooting, and preventive maintenance',
      },
      {
        name: 'Networking Basics',
        detail: 'IP configuration, LAN connectivity setup, internet setup, shared printers & folders',
      },
      {
        name: 'Data Security & Documentation',
        detail: 'Data confidentiality, asset inventory monitoring, barcode labeling, and serial tracking',
      },
      {
        name: 'Enterprise Management Tools',
        detail: 'Microsoft Office, Java, BigFix, Citrix, Qfinity, and BIOS configuration',
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Programming & Databases',
    subtitle: 'Application fundamentals and web tools',
    items: [
      {
        name: 'Programming Languages (Basic Knowledge)',
        detail: 'C, C++, C#, Java, MySQL, HTML',
      },
      {
        name: 'Web & Database Management',
        detail: 'Database encoding, structured records, and foundational web development',
      },
      {
        name: 'Development Environments',
        detail: 'Visual Studio, NetBeans, XAMPP, phpMyAdmin',
      },
    ],
  },
  {
    id: 'design-strengths',
    title: 'Visual Design & Core Strengths',
    subtitle: 'Creative communication and workplace reliability',
    items: [
      {
        name: 'Visual Graphic Design (NCIII)',
        detail: 'Canva (infographics, presentations), Photoshop, video editing, Figma, and layout design',
      },
      {
        name: 'Technical & Game Documentation',
        detail: 'Game Design Documents detailing core mechanics, player experience, and visual systems',
      },
      {
        name: 'Professional Expertise',
        detail: 'Attentive customer service, multi-tasking, working under pressure, fast learner, superb time management, and team oversight',
      },
    ],
  },
];

export const REFERENCES = [
  {
    id: 'ref-casaje',
    name: 'Ronaldo Casaje Jr.',
    role: 'Production Supervisor — Sentinel Plastic Manufacturing Corp',
  },
  {
    id: 'ref-asumen',
    name: 'Bharns Bryan Asumen',
    role: 'Warehouse Releasing Officer',
    phone: '0977-763-0607',
  },
  {
    id: 'ref-ordonio',
    name: 'Mark Ordonio',
    role: '7/11 Sales Area Maintenance',
    phone: '0975-238-3247',
  },
];
