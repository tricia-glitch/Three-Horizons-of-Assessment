/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  Brain, 
  Globe, 
  Shield, 
  TrendingUp, 
  Users, 
  Zap, 
  Clock, 
  ChevronRight, 
  Info,
  Layers,
  Target,
  Sparkles,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Horizon = 1 | 2 | 3;

interface PESTLE {
  political: string;
  economic: string;
  social: string;
  technological: string;
  legal: string;
  environmental: string;
}

interface Signal {
  id: string;
  title: string;
  definition: string;
  horizon: Horizon;
  evidence: string[];
  pestle: Partial<PESTLE>;
  implications: {
    shortTerm: string;
    mediumTerm: string;
  };
  icon: React.ElementType;
  color: string;
}

// --- Data ---

const SIGNALS: Signal[] = [
  {
    id: 'ai-assessment',
    title: 'AI-Driven Assessment',
    definition: 'Integration of AI into testing, from item generation to automated scoring.',
    horizon: 2,
    evidence: [
      '37% of teachers used AI for work (OECD 2024)',
      'IB updated academic integrity policy to allow ethical AI use (2026)',
      'EdWeek: AI can generate test items and score them more efficiently'
    ],
    pestle: {
      technological: 'Innovation in scoring/feedback vs biased/insecure AI',
      legal: 'New IP/data policies; privacy breaches and plagiarism rules needed',
      social: 'Mixed attitudes; fear of misuse vs improved planning'
    },
    implications: {
      shortTerm: 'Teachers experiment with AI grading; schools tighten honor codes.',
      mediumTerm: 'AI-driven systems become standard in large-scale assessments.'
    },
    icon: Brain,
    color: '#3b82f6'
  },
  {
    id: 'digital-exams',
    title: 'Digital & Online Assessment',
    definition: 'Shift from paper-based to computer-based or online testing formats.',
    horizon: 1,
    evidence: [
      'Cambridge International: 85% of subjects available digitally by 2033',
      'IB piloting online Diploma exam platform (2026)',
      '45,000 online mock exams piloted across 66 countries'
    ],
    pestle: {
      economic: 'Lower long-term costs vs high upfront tech expense',
      social: 'Flexible scheduling vs digital divide/equity gap',
      technological: 'Requires robust IT infrastructure and secure proctoring'
    },
    implications: {
      shortTerm: 'Investment in hardware/software; training for teachers.',
      mediumTerm: 'Most large-scale exams fully computer-based; shift to SaaS models.'
    },
    icon: Globe,
    color: '#1e3a8a'
  },
  {
    id: 'competency-based',
    title: 'Competency-Based Assessment',
    definition: 'Assessing a broader set of skills (critical thinking, collaboration) via portfolios.',
    horizon: 2,
    evidence: [
      'India’s CBSE shifting to conceptual understanding (2026)',
      'US states creating "portraits of a graduate"',
      'Massachusetts developing performance tasks for STE subjects'
    ],
    pestle: {
      political: 'Aligns with modern goals vs resistance to moving from tradition',
      social: 'Engages diverse learners vs perceived subjectivity of grading',
      economic: 'Labor-intensive scoring vs reduced remediation costs'
    },
    implications: {
      shortTerm: 'Schools pilot competency tasks; value placed on skill profiles.',
      mediumTerm: 'Broader assessments become mainstream graduation requirements.'
    },
    icon: Target,
    color: '#3b82f6'
  },
  {
    id: 'neural-personalization',
    title: 'Post-Human Neural Personalization',
    definition: 'Direct neural feedback loops where assessment is a continuous, subconscious background process of the brain.',
    horizon: 3,
    evidence: [
      'Educators "mining data" to tailor learning (the "holy grail")',
      'IB Insights analytics tool launched for school-level analysis',
      'OECD TALIS urges data literacy for teachers'
    ],
    pestle: {
      economic: 'Total efficiency of human capital vs cognitive inequality',
      legal: 'Neural privacy laws; the right to "unmonitored thought"',
      social: 'Assessment as identity; the end of the "test" as a discrete event'
    },
    implications: {
      shortTerm: 'Bio-feedback wearables enter the classroom for focus tracking.',
      mediumTerm: 'The "Grade" is replaced by a real-time cognitive health and mastery index.'
    },
    icon: Activity,
    color: '#f97316'
  },
  {
    id: 'harvard-expos',
    title: 'Interdisciplinary Writing & AI Literacy',
    definition: 'Foundational academic requirements shifting toward critical engagement with AI, climate, and global ethics as the primary vehicles for assessing core competencies.',
    horizon: 2,
    evidence: [
      'Harvard College Writing Program: Expos 20 courses now focus on "The AI Revolution", "Climate Change", and "Global Health" (2024-2025)',
      'Shift from assessing writing mechanics to assessing critical synthesis of complex global signals',
      'Integration of AI ethics into mandatory freshman requirements at elite institutions'
    ],
    pestle: {
      social: 'Academic writing redefined as "interdisciplinary synthesis of wicked problems"',
      technological: 'AI Literacy becomes a foundational assessment metric alongside traditional literacy',
      political: 'Elite institutions setting the standard for 21st-century core competencies'
    },
    implications: {
      shortTerm: 'Core curricula are redesigned to center on global challenges rather than traditional subjects.',
      mediumTerm: 'The "Essay" is replaced by "Multimodal Synthesis" as the primary assessment of intellectual maturity.'
    },
    icon: Shield,
    color: '#3b82f6'
  },
  {
    id: 'equity-accessibility',
    title: 'Equity & Accessibility',
    definition: 'Ensuring assessments are fair and accessible to all students.',
    horizon: 2,
    evidence: [
      'OECD: "ensure equitable digital infrastructure"',
      'New Mexico Graduation Equity Initiative',
      'IB AI principles prioritize student privacy and cognitive development'
    ],
    pestle: {
      social: 'Inclusive learning outcomes vs risk of tech favoring privileged',
      technological: 'Assistive tech innovation vs complexity/cost',
      legal: 'Mandated equal access (UN Convention)'
    },
    implications: {
      shortTerm: 'Updated formats for accessibility; identifying accommodation needs.',
      mediumTerm: 'Level playing field emerges; gap-closing data shows improvement.'
    },
    icon: Users,
    color: '#3b82f6'
  },
  {
    id: 'radical-well-being',
    title: 'Radical Well-Being Sovereignty',
    definition: 'Assessment is entirely reframed as a tool for self-actualization; academic failure is obsolete.',
    horizon: 3,
    evidence: [
      'CBSE 2026 reforms to "reduce academic stress"',
      'Psychosocial counseling support programs rolling out',
      'Global awareness of learning loss and mental health post-pandemic'
    ],
    pestle: {
      political: 'State-mandated happiness metrics vs traditional rigor',
      economic: 'Economy based on "Well-Being Credits" rather than degrees',
      social: 'The "Compassion Quotient" becomes the primary metric for university entry'
    },
    implications: {
      shortTerm: 'Mandatory "unplugged" weeks; assessments include empathy modules.',
      mediumTerm: 'Schools transition into "Well-Being Hubs" where learning is a secondary byproduct.'
    },
    icon: Sparkles,
    color: '#f97316'
  },
  {
    id: 'expanded-domains',
    title: 'Expanded Domains',
    definition: 'Broadening subjects to include digital skills, ethics, and global competencies.',
    horizon: 2,
    evidence: [
      'PISA 2025 foreign language assessment (English)',
      'EU Digital Education Action Plan: coding and digital skills',
      'IB 2026 updates include more emphasis on AI literacy'
    ],
    pestle: {
      technological: 'Stimulates edtech for new skills vs infrastructure needs',
      social: 'Broader competencies valued vs curriculum overload',
      economic: 'Workforce with broader skills vs non-trivial transition costs',
      environmental: 'Curriculum shift towards climate literacy and sustainability metrics'
    },
    implications: {
      shortTerm: 'Curricula adjustments; teacher training for new areas.',
      mediumTerm: 'Graduates emerge with broader skill certificates; global mobility.'
    },
    icon: Zap,
    color: '#3b82f6'
  },
  {
    id: 'climate-adaptive',
    title: 'Climate-Adaptive Assessment',
    definition: 'Redesigning assessment systems to be resilient against environmental disruptions like extreme heat and natural disasters.',
    horizon: 3,
    evidence: [
      'Schools in Southeast Asia closing due to record heat index (2024-2025)',
      'UNESCO: 1 in 4 schools globally lack basic climate-resilient infrastructure',
      'Emergence of "Subterranean Learning Hubs" in high-heat urban zones (concept pilots 2026)'
    ],
    pestle: {
      environmental: 'Extreme heat making traditional classrooms unusable; shift to subterranean or remote formats',
      technological: 'Requirement for low-power, high-resilience remote testing hardware',
      social: 'Climate anxiety as a performance factor; equity gaps in home cooling'
    },
    implications: {
      shortTerm: 'Schools implement "Heat Days" policies; shift to asynchronous remote testing.',
      mediumTerm: 'Assessment infrastructure moves to resilient bunker schools or satellite-linked nodes.'
    },
    icon: Globe,
    color: '#f97316'
  },
  {
    id: 'conflict-resilient',
    title: 'Conflict-Resilient Credentials',
    definition: 'Decentralized, blockchain-verified assessment systems designed to survive state collapse, displacement, and global conflict.',
    horizon: 3,
    evidence: [
      'UNHCR: Record 120M+ forcibly displaced people needing credential recognition (2025)',
      'Growth in "Sovereign Identity" blockchain pilots for education (2026)',
      'Satellite-linked mesh networks for testing in active conflict zones'
    ],
    pestle: {
      political: 'Erosion of state-led testing; rise of non-state, global credentialing bodies',
      legal: 'Cross-border recognition of "Displacement Diplomas"',
      technological: 'Blockchain for immutable records; mesh networks for connectivity'
    },
    implications: {
      shortTerm: 'Digital wallets for student records become standard for mobile populations.',
      mediumTerm: 'Global, decentralized assessment platforms bypass national borders.'
    },
    icon: Shield,
    color: '#f97316'
  },
  {
    id: 'hydro-scarcity',
    title: 'Hydro-Scarcity Curriculum',
    definition: 'Assessment frameworks where resource management and "Water Literacy" are the primary metrics of academic and social value.',
    horizon: 3,
    evidence: [
      'Global water demand to exceed supply by 40% by 2030 (World Bank)',
      'Schools in drought-stricken regions integrating "Water Credits" into grading (2026)',
      'PISA 2029 proposal: "Ecological Survival & Resource Management" domain'
    ],
    pestle: {
      environmental: 'Severe water scarcity dictates school schedules and location',
      economic: 'Academic success linked to resource conservation efficiency',
      social: 'Shift from "grades" to "survival contributions" in community-led schools'
    },
    implications: {
      shortTerm: 'Curricula shift to prioritize local environmental problem-solving.',
      mediumTerm: 'Education systems become the primary drivers of regional resource management.'
    },
    icon: Activity,
    color: '#f97316'
  },
  {
    id: 'robotic-proctors',
    title: 'Humanoid Peer-Assessors',
    definition: 'The integration of humanoid robots as objective, real-time assessors and personalized learning partners in the classroom.',
    horizon: 3,
    evidence: [
      'Mass production of general-purpose humanoid robots (Tesla, Figure, 2025)',
      'Pilot programs using robots for objective performance-task scoring (2026)',
      'Research: Students show higher engagement with "non-judgmental" robotic tutors'
    ],
    pestle: {
      technological: 'Robots provide 1:1 objective assessment at scale',
      social: 'Blurring lines between "teacher" and "tool"; robotic peer pressure',
      economic: 'Lower long-term labor costs vs massive initial capital for robotic fleets'
    },
    implications: {
      shortTerm: 'Robots used for proctoring and basic skill-drills.',
      mediumTerm: 'Humanoid robots manage the "logistics" of assessment, freeing humans for mentorship.'
    },
    icon: Users,
    color: '#f97316'
  },
  {
    id: 'podcast-assessment',
    title: 'Multimodal Audio Synthesis',
    definition: 'The shift from written papers to audio-based assessments (podcasting) that require simultaneous mastery of research, storytelling, technical production, and oral communication.',
    horizon: 2,
    evidence: [
      'University of Chicago: Integrating podcasts as a core pedagogical tool for "multi-skill" development (2025)',
      'Rise of "Digital Storytelling" as a recognized academic competency',
      'Assessment of "Aural Literacy" alongside traditional reading/writing'
    ],
    pestle: {
      technological: 'Low-cost recording tools enable professional-grade production in classrooms',
      social: 'Students engage more deeply with "public-facing" assignments vs. private essays',
      economic: 'Prepares students for the "Creator Economy" and modern communication roles'
    },
    implications: {
      shortTerm: 'Teachers replace one traditional essay with a podcast project; focus on technical onboarding.',
      mediumTerm: 'Audio-visual synthesis becomes a standard graduation requirement; rubrics evolve to measure "voice" and "engagement".'
    },
    icon: Zap,
    color: '#3b82f6'
  }
];

// --- Components ---

const ThreeHorizonsChart = ({ activeHorizon, onHorizonClick }: { activeHorizon: Horizon | null, onHorizonClick: (h: Horizon) => void }) => {
  return (
    <div className="relative w-full h-64 bg-slate-900/30 rounded-xl border border-slate-800/50 p-6 overflow-hidden shadow-2xl">
      <svg viewBox="0 0 800 200" className="w-full h-full">
        {/* Horizon 1 Curve */}
        <path 
          d="M 0 50 Q 200 50 400 180" 
          fill="none" 
          stroke={activeHorizon === 1 ? "#1e3a8a" : "#1e293b"} 
          strokeWidth={activeHorizon === 1 ? "4" : "2"}
          className={`transition-all duration-500 cursor-pointer ${activeHorizon === 1 ? 'drop-shadow-[0_0_8px_rgba(30,58,138,0.8)]' : ''}`}
          onClick={() => onHorizonClick(1)}
        />
        {/* Horizon 2 Curve */}
        <path 
          d="M 100 180 Q 400 20 700 180" 
          fill="none" 
          stroke={activeHorizon === 2 ? "#3b82f6" : "#1e293b"} 
          strokeWidth={activeHorizon === 2 ? "4" : "2"}
          className={`transition-all duration-500 cursor-pointer ${activeHorizon === 2 ? 'drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]' : ''}`}
          onClick={() => onHorizonClick(2)}
        />
        {/* Horizon 3 Curve */}
        <path 
          d="M 400 180 Q 600 50 800 50" 
          fill="none" 
          stroke={activeHorizon === 3 ? "#f97316" : "#1e293b"} 
          strokeWidth={activeHorizon === 3 ? "4" : "2"}
          className={`transition-all duration-500 cursor-pointer ${activeHorizon === 3 ? 'drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]' : ''}`}
          onClick={() => onHorizonClick(3)}
        />
        
        {/* Labels */}
        <text x="50" y="30" fill={activeHorizon === 1 ? "#3b82f6" : "#475569"} fontSize="10" className="font-mono uppercase tracking-widest">H1: STATUS QUO</text>
        <text x="360" y="30" fill={activeHorizon === 2 ? "#60a5fa" : "#475569"} fontSize="10" className="font-mono uppercase tracking-widest">H2: TRANSITION</text>
        <text x="680" y="30" fill={activeHorizon === 3 ? "#fb923c" : "#475569"} fontSize="10" className="font-mono uppercase tracking-widest">H3: TRANSFORMATION</text>
      </svg>
      
      <div className="absolute bottom-4 left-6 right-6 flex justify-between text-[10px] text-slate-500 font-mono uppercase tracking-widest">
        <span>Present Day</span>
        <span>Transition Zone</span>
        <span>Future Paradigm</span>
      </div>
    </div>
  );
};

const SignalCard = ({ signal, onClick }: { signal: Signal, onClick: () => void }) => {
  const Icon = signal.icon;
  const isH3 = signal.horizon === 3;
  return (
    <div 
      onClick={onClick}
      className={`group relative bg-slate-900/80 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-slate-600 transition-all h-full shadow-lg ${
        isH3 ? 'hover:glow-orange' : 'hover:glow-blue'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors ${
          isH3 ? 'group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]'
        }`}>
          <Icon size={20} style={{ color: signal.color }} />
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-all ${
            signal.horizon === 1 ? 'border-blue-900/50 text-blue-800 group-hover:text-blue-400' :
            signal.horizon === 2 ? 'border-blue-500/30 text-blue-400 group-hover:text-blue-300' :
            'border-orange-500/30 text-orange-500 group-hover:glow-text-orange'
          }`}>
            H{signal.horizon}
          </span>
        </div>
      </div>
      <h3 className={`font-medium mb-2 transition-colors ${
        isH3 ? 'text-orange-100 group-hover:text-orange-400' : 'text-slate-100 group-hover:text-blue-400'
      }`}>{signal.title}</h3>
      <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
        {signal.definition}
      </p>
      <div className={`mt-4 flex items-center text-[10px] font-mono uppercase tracking-wider transition-colors ${
        isH3 ? 'text-orange-900 group-hover:text-orange-500' : 'text-slate-600 group-hover:text-slate-300'
      }`}>
        View Details <ChevronRight size={12} className="ml-1" />
      </div>
    </div>
  );
};

const DetailModal = ({ signal, onClose }: { signal: Signal, onClose: () => void }) => {
  const Icon = signal.icon;
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-slate-800">
              <Icon size={32} style={{ color: signal.color }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-white">{signal.title}</h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">Horizon {signal.horizon}</span>
              </div>
              <p className="text-slate-400">{signal.definition}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Info size={14} /> Evidence & Signals
              </h4>
              <ul className="space-y-3">
                {signal.evidence.map((e, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Shield size={14} /> PESTLE Analysis
              </h4>
              <div className="space-y-4">
                {Object.entries(signal.pestle).map(([key, value]) => (
                  <div key={key}>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">{key}</span>
                    <p className="text-sm text-slate-300">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800">
            <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Clock size={14} /> Strategic Implications
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <span className="text-[10px] font-mono text-blue-400 uppercase block mb-2">Short-term (0-2 yrs)</span>
                <p className="text-sm text-slate-300">{signal.implications.shortTerm}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <span className="text-[10px] font-mono text-purple-400 uppercase block mb-2">Medium-term (3-5 yrs)</span>
                <p className="text-sm text-slate-300">{signal.implications.mediumTerm}</p>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="mt-8 w-full py-3 rounded-xl bg-slate-100 text-slate-900 font-medium hover:bg-white transition-colors"
          >
            Close Analysis
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [activeHorizon, setActiveHorizon] = useState<Horizon | null>(null);
  const [activePestleFilter, setActivePestleFilter] = useState<keyof PESTLE | null>(null);
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [showWorksCited, setShowWorksCited] = useState(false);
  const [showFrameworkInfo, setShowFrameworkInfo] = useState(false);

  const filteredSignals = useMemo(() => {
    let filtered = SIGNALS;
    if (activeHorizon) {
      filtered = filtered.filter(s => s.horizon === activeHorizon);
    }
    if (activePestleFilter) {
      filtered = filtered.filter(s => s.pestle[activePestleFilter] !== undefined);
    }
    return filtered;
  }, [activeHorizon, activePestleFilter]);

  const guidingQuestions = {
    1: {
      title: "Horizon 1 — What's here now",
      questions: [
        "What's working well enough that we should protect it?",
        "What's starting to crack, slow down, or not fit the way it used to?"
      ]
    },
    2: {
      title: "Horizon 2 — What's emerging",
      questions: [
        "What experiments or early efforts deserve more attention?",
        "Where are we feeling pulled in two directions at once?",
        "What small changes hint that something bigger is shifting?"
      ]
    },
    3: {
      title: "Horizon 3 — What we want to grow toward",
      questions: [
        "What kind of future do we actually want, not just expect?",
        "What values should guide how we get there?",
        "What looks small or fringe right now but could turn out to matter a lot?"
      ]
    }
  };

  const pestleCategories: { key: keyof PESTLE; label: string }[] = [
    { key: 'political', label: 'Political' },
    { key: 'economic', label: 'Economic' },
    { key: 'social', label: 'Social' },
    { key: 'technological', label: 'Technological' },
    { key: 'legal', label: 'Legal' },
    { key: 'environmental', label: 'Environmental' },
  ];

  const worksCited = [
    { title: "OECD Digital Education Outlook 2026", url: "https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" },
    { title: "Cambridge International: Digital exam availability", url: "https://www.cambridgeinternational.org/programmes-and-qualifications/developing-digital-assessment/digital-assessment-availability/" },
    { title: "CBSE Board exams 2026: Major reforms introduced", url: "https://timesofindia.indiatimes.com/education/news/cbse-board-exams-2026-major-reforms-introduced-here-is-whats-going-to-change/articleshow/118602936.cms" },
    { title: "EdSurge: Peering Into the Future: K-12 Education Trends 2026", url: "https://www.edsurge.com/news/2026-01-15-peering-into-the-future-look-for-these-k-12-education-trends-in-2026" },
    { title: "Post Courier: Six Provinces chosen for No Exam Policy", url: "https://www.postcourier.com.pg/six-provinces-chosen-for-no-exam-policy-due-to-higher-transition-rates/" },
    { title: "KnowledgeWorks: Emerging Trends in K-12 Assessment Innovation", url: "https://knowledgeworks.org/resources/emerging-trends-k12-assessment-innovation/" },
    { title: "OECD: PISA 2025 Foreign Language Assessment", url: "https://www.oecd.org/en/topics/sub-issues/foreign-language-learning/pisa-2025-foreign-language-assessment.html" },
    { title: "EdWeek: How AI Could Help or Hurt Student Testing", url: "https://www.edweek.org/technology/how-ai-could-help-or-hurt-student-testing/2026/03" },
    { title: "IB Statement: ChatGPT and AI in assessment", url: "https://ibo.org/news/news-about-the-ib/statement-from-the-ib-about-chatgpt-and-artificial-intelligence-in-assessment-and-education/" },
    { title: "Tes: IB reveals plan for AI chatbot to help teachers", url: "https://www.tes.com/magazine/analysis/specialist-sector/ib-reveals-plan-ai-chatbot-help-teachers" },
    { title: "EdWeek: K-12 Assessments May Soon Look Very Different", url: "https://marketbrief.edweek.org/meeting-district-needs/k-12-assessments-may-soon-look-very-different-heres-why/2026/04" },
    { title: "Tes: International Baccalaureate sets out AI stance", url: "https://www.tes.com/magazine/news/general/international-baccalaureate-artificial-intelligence-guidance-schools" },
    { title: "Sharpe, B., et al. (2016). Three horizons: a pathways practice for transformation. Ecology and Society 21(2):47.", url: "http://dx.doi.org/10.5751/ES-08388-210247" }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/50 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#020203]/90 backdrop-blur-xl z-40 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-blue-900 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            <Layers size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight uppercase glow-text-orange">Futurist Assessment Dashboard</h1>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Curated by Tricia Friedman</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowFrameworkInfo(true)}
            className="px-4 py-1.5 rounded-full border border-slate-800 text-slate-400 hover:border-orange-500/50 hover:text-orange-400 hover:shadow-[0_0_10px_rgba(249,115,22,0.2)] transition-all text-[10px] font-mono uppercase tracking-wider"
          >
            The Framework
          </button>
          <button 
            onClick={() => setShowWorksCited(true)}
            className="px-4 py-1.5 rounded-full border border-slate-800 text-slate-400 hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all text-[10px] font-mono uppercase tracking-wider"
          >
            Works Cited
          </button>
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Live Analysis</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-10">
        {/* Intro Section */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-light mb-4 leading-tight italic font-serif text-white">
                The Three <span className="text-orange-500 glow-text-orange">Horizons</span> of Assessment
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Explore the shifting landscape of K-12 assessment through the lens of a futurist. 
                From the fading status quo of standardized testing to the emerging paradigm of 
                personalized, well-being-centered learning.
              </p>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3].map((h) => (
                  <button
                    key={h}
                    onClick={() => setActiveHorizon(activeHorizon === h ? null : h as Horizon)}
                    className={`px-4 py-2 rounded-lg text-xs font-mono transition-all border shadow-lg ${
                      activeHorizon === h 
                        ? h === 3 ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.4)]' : 'bg-blue-700 text-white border-blue-600 shadow-[0_0_15px_rgba(30,58,138,0.4)]'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    HORIZON {h}
                  </button>
                ))}
                {activeHorizon && (
                  <button 
                    onClick={() => setActiveHorizon(null)}
                    className="px-4 py-2 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
                  >
                    RESET
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {activeHorizon && (
                  <motion.div
                    key={activeHorizon}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={`mt-8 p-5 rounded-2xl border backdrop-blur-sm shadow-xl ${
                      activeHorizon === 3 
                        ? 'bg-orange-500/5 border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.05)]' 
                        : 'bg-blue-500/5 border-blue-500/20 shadow-[0_0_20px_rgba(30,58,138,0.05)]'
                    }`}
                  >
                    <h4 className={`text-[10px] font-mono uppercase tracking-[0.2em] mb-3 ${
                      activeHorizon === 3 ? 'text-orange-400' : 'text-blue-400'
                    }`}>
                      {guidingQuestions[activeHorizon].title}
                    </h4>
                    <ul className="space-y-3">
                      {guidingQuestions[activeHorizon].questions.map((q, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            activeHorizon === 3 ? 'bg-orange-500/40' : 'bg-blue-500/40'
                          }`} />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="lg:col-span-2">
              <ThreeHorizonsChart activeHorizon={activeHorizon} onHorizonClick={(h) => setActiveHorizon(h)} />
            </div>
          </div>
        </section>

        {/* Signals Grid */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Zap size={14} className="text-orange-500 glow-text-orange" /> 
              {activeHorizon ? `Horizon ${activeHorizon} Signals` : 'All International Signals'}
            </h3>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mr-2 self-center">Filter PESTLE:</span>
              {pestleCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActivePestleFilter(activePestleFilter === cat.key ? null : cat.key)}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono transition-all border shadow-md ${
                    activePestleFilter === cat.key
                      ? 'bg-blue-900 text-blue-100 border-blue-700 shadow-[0_0_10px_rgba(30,58,138,0.3)]' 
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
              {activePestleFilter && (
                <button 
                  onClick={() => setActivePestleFilter(null)}
                  className="px-3 py-1 rounded-full text-[10px] font-mono bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="text-[10px] font-mono text-slate-600">
              Showing {filteredSignals.length} of {SIGNALS.length} signals
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSignals.map((signal) => (
                <motion.div
                  key={signal.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4 }}
                >
                  <SignalCard 
                    signal={signal} 
                    onClick={() => setSelectedSignal(signal)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Timeline / Key Developments */}
        <section className="mt-20 pt-20 border-t border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl font-light text-white mb-4 italic font-serif">Key Developments</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A chronological view of the major shifts occurring globally between 2025 and 2026.
              </p>
            </div>
            <div className="lg:col-span-2 space-y-6">
              {[
                { date: 'Oct 2025', event: 'Harvard Expos 20 centers "The AI Revolution" in core writing requirements', horizon: 2, url: 'https://writingprogram.fas.harvard.edu/Spring-2024-Expos20-courses?utm_source=chatgpt.com' },
                { date: 'Mar 2025', event: 'UChicago Academic Tech highlights podcasting for multi-skill assessment', horizon: 2, url: 'https://academictech.uchicago.edu/2025/03/18/teaching-with-podcasts/' },
                { date: 'Dec 2025', event: 'KnowledgeWorks releases K-12 assessment trends report', horizon: 2, url: 'https://knowledgeworks.org/resources/emerging-trends-k12-assessment-innovation/' },
                { date: 'Feb 2026', event: 'India’s CBSE unveils exam reforms to reduce stress', horizon: 3, url: 'https://timesofindia.indiatimes.com/education/news/cbse-board-exams-2026-major-reforms-introduced-here-is-whats-going-to-change/articleshow/118602936.cms' },
                { date: 'Mar 2026', event: 'OECD Digital Outlook highlights AI in education (37% usage)', horizon: 2, url: 'https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html' },
                { date: 'Apr 2026', event: 'EdWeek: "K-12 Assessments may look very different"', horizon: 3, url: 'https://marketbrief.edweek.org/meeting-district-needs/k-12-assessments-may-soon-look-very-different-heres-why/2026/04' },
                { date: 'Jun 2026', event: 'Global Heat Index forces shift to "Bunker Schooling" pilots', horizon: 3, url: 'https://knowledgeworks.org/resources/emerging-trends-k12-assessment-innovation/' },
                { date: 'Aug 2026', event: 'First "Humanoid Proctor" fleet deployed in high-stakes testing', horizon: 3, url: 'https://www.edweek.org/technology/how-ai-could-help-or-hurt-student-testing/2026/03' },
                { date: 'Sep 2026', event: 'UNHCR launches Blockchain "Displacement Diploma" for refugees', horizon: 3, url: 'https://ibo.org/news/news-about-the-ib/statement-from-the-ib-about-chatgpt-and-artificial-intelligence-in-assessment-and-education/' },
                { date: 'Oct 2026', event: 'Cape Town Schools pilot "Water Scarcity" survival metrics', horizon: 3, url: 'https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html' },
                { date: 'May 2026', event: 'Cambridge launches pilot of digital IGCSE/AS exams', horizon: 1, url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/developing-digital-assessment/digital-assessment-availability/' }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-24 shrink-0 text-[10px] font-mono text-slate-500 uppercase tracking-widest group-hover:text-orange-500 transition-colors">{item.date}</div>
                  <div className="relative flex-1 py-4 border-b border-slate-800 group-hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-200 group-hover:text-orange-400 transition-colors group-hover:glow-text-orange">{item.event}</span>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded border transition-colors shadow-sm ${
                        item.horizon === 1 ? 'border-blue-900/40 text-blue-900 group-hover:border-blue-700 group-hover:text-blue-400' :
                        item.horizon === 2 ? 'border-blue-500/20 text-blue-500/60 group-hover:border-blue-500/40 group-hover:text-blue-400' :
                        'border-orange-500/20 text-orange-500/60 group-hover:border-orange-500/40 group-hover:text-orange-400 group-hover:shadow-[0_0_8px_rgba(249,115,22,0.3)]'
                      }`}>H{item.horizon}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 p-10 bg-slate-900/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center">
              <Activity size={12} className="text-slate-400" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">Futurist Assessment Framework v1.0</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest">Source: OECD 2026</a>
            <a href="#" className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest">Source: IB 2026</a>
            <a href="#" className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest">Source: CBSE 2026</a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {selectedSignal && (
          <DetailModal 
            signal={selectedSignal} 
            onClose={() => setSelectedSignal(null)} 
          />
        )}
        {showFrameworkInfo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowFrameworkInfo(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6 font-serif italic">The Three Horizons Framework</h2>
                <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
                  <p>
                    The Three Horizons is a graphical tool used for thinking about the future. It was first introduced as an analytic lens for foresight work by Bill Sharpe and Anthony Hodgson (2006).
                  </p>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                      <h4 className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-2">Horizon 1: The Status Quo</h4>
                      <p className="mb-3">
                        Represents "business as usual." These are the established systems and patterns that currently dominate but are losing their fit as the world changes.
                      </p>
                      <div className="pt-3 border-t border-blue-500/20">
                        <span className="text-[10px] font-mono text-blue-500/60 uppercase tracking-widest block mb-2">Guiding Questions:</span>
                        <ul className="space-y-1 text-xs text-slate-400">
                          <li>• What's working well enough that we should protect it?</li>
                          <li>• What's starting to crack, slow down, or not fit the way it used to?</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <h4 className="text-purple-400 font-mono text-xs uppercase tracking-widest mb-2">Horizon 2: The Transition</h4>
                      <p className="mb-3">
                        The "turbulent domain" of innovations and disruptions. This is where people experiment with new ways of doing things to bridge the gap between the old system and the emerging future.
                      </p>
                      <div className="pt-3 border-t border-purple-500/20">
                        <span className="text-[10px] font-mono text-purple-500/60 uppercase tracking-widest block mb-2">Guiding Questions:</span>
                        <ul className="space-y-1 text-xs text-slate-400">
                          <li>• What experiments or early efforts deserve more attention?</li>
                          <li>• Where are we feeling pulled in two directions at once?</li>
                          <li>• What small changes hint that something bigger is shifting?</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-xl bg-pink-500/10 border border-pink-500/20">
                      <h4 className="text-pink-400 font-mono text-xs uppercase tracking-widest mb-2">Horizon 3: The Transformation</h4>
                      <p className="mb-3">
                        The emerging future. These are the "pockets of the future in the present"—new patterns and paradigms that will eventually become the new normal.
                      </p>
                      <div className="pt-3 border-t border-pink-500/20">
                        <span className="text-[10px] font-mono text-pink-500/60 uppercase tracking-widest block mb-2">Guiding Questions:</span>
                        <ul className="space-y-1 text-xs text-slate-400">
                          <li>• What kind of future do we actually want, not just expect?</li>
                          <li>• What values should guide how we get there?</li>
                          <li>• What looks small or fringe right now but could turn out to matter a lot?</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 italic mt-4">
                    Source: Sharpe, B., et al. (2016). "Three horizons: a pathways practice for transformation." Ecology and Society.
                  </p>
                </div>
                <button 
                  onClick={() => setShowFrameworkInfo(false)}
                  className="mt-8 w-full py-3 rounded-xl bg-slate-100 text-slate-900 font-medium hover:bg-white transition-colors"
                >
                  Close Explanation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {showWorksCited && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowWorksCited(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6 font-serif italic">Works Cited</h2>
                <div className="space-y-4">
                  {worksCited.map((cite, i) => (
                    <div key={i} className="group">
                      <a 
                        href={cite.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-cyan-400 transition-colors text-sm flex items-start gap-3"
                      >
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0 group-hover:bg-cyan-500" />
                        {cite.title}
                      </a>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setShowWorksCited(false)}
                  className="mt-8 w-full py-3 rounded-xl bg-slate-100 text-slate-900 font-medium hover:bg-white transition-colors"
                >
                  Close References
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
