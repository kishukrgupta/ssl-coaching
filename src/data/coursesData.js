/**
 * Class-wise Education & Course Offerings (Configurable / Provisional)
 * All subjects, schedules, and boards are structured for demo pitch and
 * should be confirmed by the institute owner.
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
    badge: 'Provisional Curriculum',
    title: 'Foundation Batch (Class 6, 7 & 8)',
    boards: 'CBSE / BSEB / ICSE (To Be Confirmed)',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    description:
      'Strong conceptual base building, NCERT alignment, regular weekly worksheets, and habit formation for young learners.',
    highlights: [
      'Concept clarity from fundamentals',
      'Weekly progress checks & notebook review',
      'Batch timings: Pending owner confirmation',
    ],
  },
  {
    id: 'class-9-foundation',
    category: 'secondary',
    badge: 'Provisional Curriculum',
    title: 'Class 9 — Pre-Board Excellence',
    boards: 'CBSE & Bihar Board (BSEB)',
    subjects: ['Mathematics', 'Science (Physics, Chem, Bio)', 'English'],
    description:
      'Bridging middle school to board-level rigor with structured notes, numerical problem solving, and periodic tests.',
    highlights: [
      'Chapter-wise test series',
      'Dedicated doubt-clearing sessions',
      'Batch timings: Pending owner confirmation',
    ],
  },
  {
    id: 'class-10-board',
    category: 'secondary',
    badge: 'Flagship Batch (Provisional)',
    title: 'Class 10 — Board Target Batch',
    boards: 'CBSE & Bihar Board (BSEB)',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English'],
    description:
      'Comprehensive board exam preparation covering NCERT, exemplar questions, previous year papers, and full-syllabus mock tests.',
    highlights: [
      'Model paper & answer-writing practice',
      'Parent-teacher performance updates',
      'Batch timings: Pending owner confirmation',
    ],
  },
  {
    id: 'class-11-12-senior',
    category: 'senior',
    badge: 'Streams Pending Confirmation',
    title: 'Class 11 & 12 — Senior Secondary',
    boards: 'CBSE & BSEB (Science / Stream Details Pending)',
    subjects: ['Core Subjects (To Be Confirmed by Owner)'],
    description:
      'Focused board and competitive readiness with in-depth topic coverage, regular evaluations, and personalized guidance.',
    highlights: [
      'Stream & subject list to be finalized by owner',
      'Concept + numerical mastery',
      'Batch timings: Pending owner confirmation',
    ],
  },
];
