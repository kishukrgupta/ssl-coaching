/**
 * Class-wise Education & Course Offerings (Configurable)
 */

export const courseCategories = [
  { id: 'all', label: 'All Classes' },
  { id: 'foundation', label: 'Class 6 – 8 (Foundation)' },
  { id: 'secondary', label: 'Class 9 – 10 (Boards)' },
  { id: 'senior', label: 'Class 11 – 12 (Senior)' },
];

export const coursesData = [
  {
    id: 'class-6-8-foundation',
    category: 'foundation',
    badge: 'Foundation',
    title: 'Foundation Batch (Class 6, 7 & 8)',
    boards: 'CBSE / BSEB / ICSE',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    description:
      'Strong conceptual base building, NCERT alignment, regular weekly worksheets, and disciplined study habits for young learners.',
    highlights: [
      'Concept clarity from fundamentals',
      'Weekly progress checks & notebook review',
      'Small-batch personalised guidance',
    ],
  },
  {
    id: 'class-9-foundation',
    category: 'secondary',
    badge: 'Pre-Board',
    title: 'Class 9 — Pre-Board Excellence',
    boards: 'CBSE & Bihar Board (BSEB)',
    subjects: ['Mathematics', 'Science (Physics, Chem, Bio)', 'English'],
    description:
      'Bridging middle school to board-level rigour with structured notes, numerical problem solving, and periodic tests.',
    highlights: [
      'Chapter-wise test series',
      'Dedicated doubt-clearing sessions',
      'Regular concept revision & practice',
    ],
  },
  {
    id: 'class-10-board',
    category: 'secondary',
    badge: 'Flagship Batch',
    title: 'Class 10 — Board Target Batch',
    boards: 'CBSE & Bihar Board (BSEB)',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English'],
    description:
      'Comprehensive board exam preparation covering NCERT, exemplar questions, previous year papers, and full-syllabus mock tests.',
    highlights: [
      'Model paper & answer-writing practice',
      'Parent-teacher performance updates',
      'Full-syllabus mock board evaluations',
    ],
  },
  {
    id: 'class-11-12-senior',
    category: 'senior',
    badge: 'Streams on Enquiry',
    title: 'Class 11 & 12 — Senior Secondary',
    boards: 'CBSE & BSEB',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Commerce'],
    description:
      'Focused board and competitive readiness with in-depth topic coverage, regular evaluations, and personalised guidance.',
    highlights: [
      'Subject & stream options on enquiry',
      'Concept + numerical mastery',
      'Board & entrance-oriented test series',
    ],
  },
];
