import type { JobStatus, ProvenanceType } from '../components';

export type WorkspaceScope = 'private' | 'group';
export type TeachingModeId = 'explain' | 'deep' | 'socratic' | 'exam' | 'quick';

export interface MockFolder {
  id: string;
  workspaceId: string;
  parentId: string | null;
  name: string;
}

export interface MockCitation {
  chunkId: string;
  label: string;
  excerpt: string;
  verified: boolean;
}

export interface MockMaterial {
  id: string;
  workspaceId: string;
  folderId: string;
  title: string;
  fileType: 'PDF' | 'PPTX' | 'DOCX' | 'OCR Scan' | 'YouTube';
  provenance: ProvenanceType;
  lowConfidence: boolean;
  lowConfidenceNote?: string;
  summaryByMode: Record<TeachingModeId, string>;
  citations: MockCitation[];
}

export interface MockWorkspace {
  id: string;
  name: string;
  scope: WorkspaceScope;
  roleLabel: string;
  description: string;
}

export interface MockJobEntry {
  id: string;
  title: string;
  status: JobStatus;
  stageLabel: string;
  progress?: number;
  errorMessage?: string;
  requestId?: string;
  retryable?: boolean;
}

export interface MockQuizItem {
  id: string;
  topic: string;
  provenance: ProvenanceType;
  sourceLabel: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  feedback: {
    correctAnswer: string;
    explanation: string;
    sourceRef: string;
    weakConceptTag: string;
    extraPractice: string;
  };
}

export interface MockFlashcard {
  id: string;
  topic: string;
  front: string;
  back: string;
  origin: 'Manual' | 'AI-Recommended';
  whyRecommended?: string;
  citationLabel: string;
  chunkId: string;
  bucket: 'due' | 'upcoming' | 'overdue';
}

export interface MockTopicMastery {
  id: string;
  topic: string;
  accuracyPercent: number;
  attempts: number;
  status: 'Strong' | 'Developing' | 'Needs Review';
}

export interface MockGoal {
  id: string;
  title: string;
  target: string;
  completedPercent: number;
  pace: 'Flexible' | 'Balanced' | 'Intensive';
}

export interface MockHistoryEntry {
  id: string;
  timestamp: string;
  kind: 'Upload' | 'Study Kit' | 'Quiz' | 'Revision';
  title: string;
  workspaceName: string;
  detail: string;
  provenance?: ProvenanceType;
}

export const TEACHING_MODES: readonly { id: TeachingModeId; label: string }[] = [
  { id: 'explain', label: 'Explain' },
  { id: 'deep', label: 'Deep Learning' },
  { id: 'socratic', label: 'Socratic' },
  { id: 'exam', label: 'Exam' },
  { id: 'quick', label: 'Quick Revision' },
];

export const MOCK_WORKSPACES: readonly MockWorkspace[] = [
  {
    id: 'ws_personal',
    name: 'Physics & Calculus (Personal)',
    scope: 'private',
    roleLabel: 'Owner · Private',
    description: 'Private study space. Preference memory and Preparation Score stay yours alone.',
  },
  {
    id: 'ws_group',
    name: 'Semester 3 Study Group',
    scope: 'group',
    roleLabel: 'Editor · Shared',
    description:
      'Shared workspace. Personal memory and weak-topic diagnostics remain strictly off.',
  },
];

export const MOCK_FOLDERS: readonly MockFolder[] = [
  { id: 'f_thermo', workspaceId: 'ws_personal', parentId: null, name: 'Thermodynamics' },
  {
    id: 'f_thermo_laws',
    workspaceId: 'ws_personal',
    parentId: 'f_thermo',
    name: 'First & Second Laws',
  },
  { id: 'f_calc', workspaceId: 'ws_personal', parentId: null, name: 'Calculus' },
  { id: 'f_ds', workspaceId: 'ws_group', parentId: null, name: 'Data Structures' },
  { id: 'f_ds_trees', workspaceId: 'ws_group', parentId: 'f_ds', name: 'Trees & Graphs' },
];

export const MOCK_MATERIALS: readonly MockMaterial[] = [
  {
    id: 'mat_thermo_1',
    workspaceId: 'ws_personal',
    folderId: 'f_thermo_laws',
    title: 'Chapter 4: First Law of Thermodynamics',
    fileType: 'PDF',
    provenance: 'student_created',
    lowConfidence: false,
    summaryByMode: {
      explain:
        'Energy is conserved inside a thermodynamic system: heat supplied (dQ) either raises internal energy (dU) or performs work (dW), written dU = dQ − dW.',
      deep: 'Because internal energy U is a state function, dU depends solely on equilibrium endpoints, whereas dQ and dW are path-dependent inexact differentials.',
      socratic:
        'If a gas expands isothermally (constant temperature, ideal gas), what happens to dU—and what does that imply about the relation between dQ and dW?',
      exam: 'State the sign convention clearly before substituting values: positive dQ enters the system; positive dW is work done by the system.',
      quick: 'Formula: dU = dQ − dW · State fn: U · Path fns: Q, W · Isothermal ideal gas: dU = 0.',
    },
    citations: [
      {
        chunkId: 'chk_thermo_p14',
        label: 'p. 14',
        excerpt:
          'First Law balance: ΔU = Q − W, where Q is net heat absorbed and W is work done by the expanding gas.',
        verified: true,
      },
      {
        chunkId: 'chk_thermo_s06',
        label: 'Slide 6',
        excerpt:
          'Sign convention check: compression against the gas makes W negative, raising internal energy when adiabatic.',
        verified: true,
      },
    ],
  },
  {
    id: 'mat_scan_1',
    workspaceId: 'ws_personal',
    folderId: 'f_calc',
    title: 'Scanned Notes: Integration by Parts',
    fileType: 'OCR Scan',
    provenance: 'ai_generated',
    lowConfidence: true,
    lowConfidenceNote:
      'Handwriting in the lower margin was partially faint. Review recognized terms before generating quizzes.',
    summaryByMode: {
      explain:
        'Use ∫ u dv = uv − ∫ v du by choosing u as the function that simplifies when differentiated.',
      deep: 'Integration by parts reverses the product rule d(uv) = u dv + v du across a definite or indefinite integral.',
      socratic: 'In ∫ x·eˣ dx, which factor becomes simpler after one derivative?',
      exam: 'Double-check limits when evaluating definite integrals: [uv]ᵃᵇ − ∫ᵃᵇ v du.',
      quick: '∫ u dv = uv − ∫ v du · Verify faintly scanned exponents manually.',
    },
    citations: [
      {
        chunkId: 'chk_calc_scan02',
        label: 'Scan p. 2',
        excerpt: 'Product rule rearrangement: u dv = d(uv) − v du (check exponent on term 2).',
        verified: true,
      },
    ],
  },
  {
    id: 'mat_group_1',
    workspaceId: 'ws_group',
    folderId: 'f_ds_trees',
    title: 'Lecture 7: Breadth-First Search (BFS)',
    fileType: 'PPTX',
    provenance: 'verified_pyq',
    lowConfidence: false,
    summaryByMode: {
      explain:
        'BFS explores graph vertices level by level using a FIFO queue, finding shortest paths in unweighted graphs.',
      deep: 'Visiting each vertex and edge at most once yields O(V + E) time complexity with O(V) auxiliary queue space.',
      socratic:
        'Why does replacing a queue with a stack break the shortest-path guarantee in unweighted graphs?',
      exam: 'Write the visited[] check when enqueuing, not dequeuing, to prevent duplicate queue entries.',
      quick: 'Structure: Queue (FIFO) · Time: O(V + E) · Space: O(V) · Unweighted shortest path.',
    },
    citations: [
      {
        chunkId: 'chk_ds_s09',
        label: 'Slide 9',
        excerpt:
          'Queue invariant: all vertices at distance d are dequeued before any vertex at distance d + 1.',
        verified: true,
      },
      {
        chunkId: 'chk_ds_yt0842',
        label: '08:42',
        excerpt: 'Marking visited on enqueue keeps queue size bounded by V.',
        verified: true,
      },
    ],
  },
];

export const MOCK_JOBS: readonly MockJobEntry[] = [
  {
    id: 'job_1',
    title: 'Mechanics_Lecture5.pdf',
    status: 'processing',
    stageLabel: 'Extracting text chunks and LaTeX notation',
    progress: 64,
  },
  {
    id: 'job_2',
    title: 'Chapter4_Thermodynamics.pdf',
    status: 'completed',
    stageLabel: 'Study kit ready with 2 verified citation chunks',
  },
  {
    id: 'job_3',
    title: 'Blurry_Board_Photo.png',
    status: 'failed',
    stageLabel: 'OCR could not read text',
    errorMessage: 'Image contrast was too low for reliable extraction. Upload a clearer scan.',
    requestId: 'req_mock_ocr_9f31',
    retryable: true,
  },
];

export const MOCK_QUIZ_ITEMS: readonly MockQuizItem[] = [
  {
    id: 'q1',
    topic: 'Thermodynamics',
    provenance: 'verified_pyq',
    sourceLabel: 'Sample PYQ · 2023',
    prompt:
      'In an isothermal expansion of an ideal gas absorbing 400 J of heat, how much work is done by the gas?',
    options: ['0 J', '200 J', '400 J', '800 J'],
    correctIndex: 2,
    feedback: {
      correctAnswer: '400 J',
      explanation:
        'For an ideal gas at constant temperature, ΔU = 0. By the First Law (ΔU = Q − W), W = Q = 400 J.',
      sourceRef: 'Chapter 4 · p. 14 (chk_thermo_p14)',
      weakConceptTag: 'Isothermal ideal-gas energy balance',
      extraPractice: 'Try 2 more First Law sign-convention problems with adiabatic steps.',
    },
  },
  {
    id: 'q2',
    topic: 'Data Structures',
    provenance: 'ai_generated',
    sourceLabel: 'Generated from Slide 9',
    prompt: 'What is the standard time complexity of BFS using an adjacency list?',
    options: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E log V)'],
    correctIndex: 1,
    feedback: {
      correctAnswer: 'O(V + E)',
      explanation:
        'Each vertex is enqueued and dequeued once, and each edge is scanned once in an undirected/directed adjacency list.',
      sourceRef: 'Lecture 7 · Slide 9 (chk_ds_s09)',
      weakConceptTag: 'Graph traversal complexity',
      extraPractice: 'Compare adjacency-list vs. adjacency-matrix traversal cost.',
    },
  },
  {
    id: 'q3',
    topic: 'Calculus',
    provenance: 'student_created',
    sourceLabel: 'Personal Deck',
    prompt: 'In integration by parts, ∫ u dv equals:',
    options: ['uv + ∫ v du', 'uv − ∫ v du', '∫ v du − uv', 'u′v − ∫ u′v′ dx'],
    correctIndex: 1,
    feedback: {
      correctAnswer: 'uv − ∫ v du',
      explanation:
        'Rearranging the product rule d(uv) = u dv + v du gives u dv = d(uv) − v du, then integrating both sides yields uv − ∫ v du.',
      sourceRef: 'Scanned Notes · Scan p. 2 (chk_calc_scan02)',
      weakConceptTag: 'Integration by parts sign error',
      extraPractice: 'Re-derive the sign on ∫ x cos(x) dx step by step.',
    },
  },
];

export const MOCK_FLASHCARDS: readonly MockFlashcard[] = [
  {
    id: 'fc1',
    topic: 'Thermodynamics',
    front: 'Write the First Law of Thermodynamics and identify the state function.',
    back: 'dU = dQ − dW. Internal energy (U) is a state function; heat (Q) and work (W) are path functions.',
    origin: 'Manual',
    citationLabel: 'p. 14',
    chunkId: 'chk_thermo_p14',
    bucket: 'due',
  },
  {
    id: 'fc2',
    topic: 'Data Structures',
    front: 'Why should BFS mark a vertex visited when enqueuing rather than dequeuing?',
    back: 'Marking visited on enqueue prevents the same neighbor from being pushed multiple times, keeping queue size bounded by V.',
    origin: 'AI-Recommended',
    whyRecommended: 'Missed a related question in recent mock practice.',
    citationLabel: '08:42',
    chunkId: 'chk_ds_yt0842',
    bucket: 'overdue',
  },
  {
    id: 'fc3',
    topic: 'Calculus',
    front: 'Recall the Hindi term for acceleration (त्वरण) and Newton’s Second Law.',
    back: 'बल = द्रव्यमान × त्वरण  (F = m × a).',
    origin: 'Manual',
    citationLabel: 'Scan p. 2',
    chunkId: 'chk_calc_scan02',
    bucket: 'upcoming',
  },
];

export const MOCK_TOPIC_MASTERY: readonly MockTopicMastery[] = [
  {
    id: 'tm1',
    topic: 'First Law of Thermodynamics',
    accuracyPercent: 84,
    attempts: 12,
    status: 'Strong',
  },
  {
    id: 'tm2',
    topic: 'Graph Traversal (BFS / DFS)',
    accuracyPercent: 68,
    attempts: 9,
    status: 'Developing',
  },
  {
    id: 'tm3',
    topic: 'Integration by Parts',
    accuracyPercent: 45,
    attempts: 7,
    status: 'Needs Review',
  },
];

export const MOCK_STUDY_DAYS = [
  { day: 'Mon', minutes: 45, sessions: 2 },
  { day: 'Tue', minutes: 30, sessions: 1 },
  { day: 'Wed', minutes: 60, sessions: 2 },
  { day: 'Thu', minutes: 25, sessions: 1 },
  { day: 'Fri', minutes: 50, sessions: 2 },
] as const;

export const MOCK_GOALS: readonly MockGoal[] = [
  {
    id: 'g1',
    title: 'Finish Thermodynamics Ch. 4–5',
    target: 'Target: End of week',
    completedPercent: 65,
    pace: 'Balanced',
  },
  {
    id: 'g2',
    title: 'Clear 15 BFS & Trees flashcards',
    target: 'Target: 3 days',
    completedPercent: 40,
    pace: 'Flexible',
  },
];

export const MOCK_SCHEDULE_CONFLICT = {
  id: 'conf_1',
  title: 'Suggested revision block overlaps your saved slot',
  existingSlot: 'Today · 6:00 PM – 6:45 PM (Calculus Problem Set)',
  proposedSlot: 'Today · 6:15 PM – 7:00 PM (Thermodynamics Review — AI suggested)',
  reason:
    'Spaced repetition flagged First Law cards due today. Nothing changes unless you approve.',
};

export const MOCK_HISTORY: readonly MockHistoryEntry[] = [
  {
    id: 'h1',
    timestamp: '2026-12-25 · 11:20 AM',
    kind: 'Quiz',
    title: 'Thermodynamics Mini-Quiz',
    workspaceName: 'Physics & Calculus (Personal)',
    detail: '3 questions practiced · 1 concept flagged for review',
    provenance: 'verified_pyq',
  },
  {
    id: 'h2',
    timestamp: '2026-12-25 · 09:45 AM',
    kind: 'Study Kit',
    title: 'Lecture 7: Breadth-First Search (BFS)',
    workspaceName: 'Semester 3 Study Group',
    detail: 'Updated Slide 9 citation notes (Shared Group AI — personal memory off)',
    provenance: 'ai_generated',
  },
  {
    id: 'h3',
    timestamp: '2026-12-24 · 08:15 PM',
    kind: 'Revision',
    title: 'Evening Flashcard Queue',
    workspaceName: 'Physics & Calculus (Personal)',
    detail: '6 cards reviewed · 2 queued for next interval',
    provenance: 'student_created',
  },
  {
    id: 'h4',
    timestamp: '2026-12-24 · 04:05 PM',
    kind: 'Upload',
    title: 'Scanned Notes: Integration by Parts',
    workspaceName: 'Physics & Calculus (Personal)',
    detail: 'OCR finished with low-confidence review warning',
  },
];
