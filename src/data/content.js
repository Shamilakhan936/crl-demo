// All role data and demo content

export const roles = [
  {
    id: 'local-recovery-manager',
    name: 'Local Recovery Manager',
    isDemoRole: true
  },
  {
    id: 'disaster-housing-recovery-lead',
    name: 'Disaster Housing Recovery Lead',
    isDemoRole: true
  },
  {
    id: 'emergency-exercise-training-coordinator',
    name: 'Emergency Exercise & Training Coordinator',
    isDemoRole: false
  },
  {
    id: 'disaster-communications-pio',
    name: 'Disaster Communications & PIO',
    isDemoRole: false
  },
  {
    id: 'emergency-operations-center-coordinator',
    name: 'Emergency Operations Center Coordinator',
    isDemoRole: false
  },
  {
    id: 'volunteer-donations-coordinator',
    name: 'Volunteer & Donations Coordinator',
    isDemoRole: false
  },
  {
    id: 'community-preparedness-coordinator',
    name: 'Community Preparedness Coordinator',
    isDemoRole: false
  },
  {
    id: 'local-hazard-mitigation-planner',
    name: 'Local Hazard Mitigation Planner',
    isDemoRole: false
  },
  {
    id: 'infrastructure-recovery-coordinator',
    name: 'Infrastructure Recovery Coordinator',
    isDemoRole: false
  },
  {
    id: 'economic-business-recovery-coordinator',
    name: 'Economic & Business Recovery Coordinator',
    isDemoRole: false
  }
];

export const welcomeMessages = {
  'local-recovery-manager': "Hi, I'm your CrisisReady Coach for the Local Recovery Manager role. I can help you focus on early priorities and generate quick deliverables to support your work.",
  
  'disaster-housing-recovery-lead': "Hi, I'm your CrisisReady Coach for the Disaster Housing Recovery Lead role. Ask me anything about early housing strategy, survivor pathways, or coordination structures.",
  
  'emergency-exercise-training-coordinator': "Hi, I'm your CrisisReady Coach for the Emergency Exercise & Training Coordinator role. I can help you design effective exercises and build training programs.",
  
  'disaster-communications-pio': "Hi, I'm your CrisisReady Coach for the Disaster Communications & PIO role. I can support you with messaging strategy, media coordination, and public information.",
  
  'emergency-operations-center-coordinator': "Hi, I'm your CrisisReady Coach for the Emergency Operations Center Coordinator role. I can help with EOC activation, operations management, and coordination.",
  
  'volunteer-donations-coordinator': "Hi, I'm your CrisisReady Coach for the Volunteer & Donations Coordinator role. I can assist with volunteer management and donations coordination strategies.",
  
  'community-preparedness-coordinator': "Hi, I'm your CrisisReady Coach for the Community Preparedness Coordinator role. I can help you build community resilience and preparedness programs.",
  
  'local-hazard-mitigation-planner': "Hi, I'm your CrisisReady Coach for the Local Hazard Mitigation Planner role. I can support hazard mitigation planning and implementation strategies.",
  
  'infrastructure-recovery-coordinator': "Hi, I'm your CrisisReady Coach for the Infrastructure Recovery Coordinator role. I can help with infrastructure assessment, prioritization, and recovery planning.",
  
  'economic-business-recovery-coordinator': "Hi, I'm your CrisisReady Coach for the Economic & Business Recovery Coordinator role. I can assist with business recovery strategies and economic revitalization."
};

export const demoQuestions = {
  'local-recovery-manager': [
    {
      question: "I just stepped into this role—what should I focus on first?",
      type: 'coaching',
      answer: "As a Local Recovery Manager, your first priority is establishing clarity—clarity in roles, priorities, and momentum. Communities rarely begin recovery with a coherent structure, so your job is to quickly build one without adding unnecessary complexity.\n\nStart by stabilizing three areas:\n\n• Operational rhythm: Set predictable meeting and decision-making schedules. Even a simple three-times-per-week touchpoint prevents chaos.\n\n• Information flow: Identify the people who actually know what's happening—often department leads and field supervisors, not formal reports. Build your early picture from them.\n\n• Partnership alignment: Connect early with state recovery leads, federal partners, philanthropic groups, and internal department heads. Relationships formed now prevent bottlenecks later.\n\nFrom there, create a stack-based priority framework showing what must happen this week, next month, and this quarter. Your role isn't to do everything—it's to build the structure that enables everyone else to do their part with clarity."
    },
    {
      question: "Can you generate a quick startup checklist for standing up the Recovery Office?",
      type: 'deliverable',
      answer: "Here's a structured 14-day launch checklist for standing up a functional Recovery Office. In the full version of CrisisReady Coach, this would be customized to your community. Download the formatted version below.",
      downloadLabel: "Download 14-Day Recovery Office Launch Checklist",
      downloadFile: "recovery-office-checklist.pdf"
    }
  ],
  
  'disaster-housing-recovery-lead': [
    {
      question: "What should my first priorities be as the housing recovery lead?",
      type: 'coaching',
      answer: "Your first responsibility is reducing confusion—for survivors, leadership, and partners. Housing recovery becomes chaotic when agencies operate independently, so your role is to establish alignment early.\n\nBegin by mapping survivor housing pathways: temporary housing, intermediate options, long-term repair, replacement, and relocation. Focus on what options exist now, not theoretical future programs. Identify the barriers that will slow progress—permitting, zoning, land availability, contractor shortages, and eligibility rules.\n\nNext, form a Housing Recovery Work Group with planning, permitting, housing authorities, human services, NGOs, and the recovery office. Use early meetings to clarify timelines, policy constraints, and the realistic pace of unit delivery.\n\nFinally, build a working inventory of potential solutions—hotel conversions, modular units, ADUs, manufactured housing, rental repair incentives, and long-term redevelopment opportunities. Your job is not to solve everything immediately—it's to bring visibility, coordination, and strategic direction."
    },
    {
      question: "Can you give me an agenda for the first Housing Recovery Work Group meeting?",
      type: 'deliverable',
      answer: "Here's a ready-to-use Housing Recovery Work Group agenda you can apply immediately. In the full version of CrisisReady Coach, this would be dynamically generated for your local context. Download the formatted version below.",
      downloadLabel: "Download Housing Recovery Work Group Agenda",
      downloadFile: "housing-recovery-agenda.pdf"
    }
  ]
};

// Helper function to find matching question
export const findMatchingQuestion = (roleId, userInput) => {
  const questions = demoQuestions[roleId];
  if (!questions) return null;
  
  const normalizedInput = userInput.trim().toLowerCase();
  return questions.find(q => q.question.toLowerCase() === normalizedInput);
};

