/**
 * Photo Gallery Data
 * Wired with authentic owner-provided photographs from `src/assets/photos/`.
 */

import photo1 from '../assets/photos/photo-1.webp';
import photo2 from '../assets/photos/photo-2.webp';
import photo3 from '../assets/photos/photo-3.webp';
import photo4 from '../assets/photos/photo-4.webp';
import photo5 from '../assets/photos/photo-5.webp';

export const galleryCategories = [
  { id: 'all', label: 'All Photos' },
  { id: 'classroom', label: 'Classrooms' },
  { id: 'campus', label: 'Campus & Students' },
  { id: 'events', label: 'Activities & Awards' },
];

export const galleryData = [
  {
    id: 'gal-1',
    category: 'classroom',
    title: 'Classroom Teaching Session',
    caption: 'Focused classroom learning at S.S.L Coaching, Khagaul',
    image: photo1,
  },
  {
    id: 'gal-2',
    category: 'campus',
    title: 'Student Batch & Mentorship',
    caption: 'Dedicated student community at Moti Chowk, J.N.L. Road',
    image: photo2,
  },
  {
    id: 'gal-3',
    category: 'events',
    title: 'Academic Gathering & Guidance',
    caption: 'Interactive student mentorship and exam preparation',
    image: photo3,
  },
  {
    id: 'gal-4',
    category: 'classroom',
    title: 'Interactive Study Environment',
    caption: 'Concept clarity and regular practice sessions',
    image: photo4,
  },
  {
    id: 'gal-5',
    category: 'events',
    title: 'S.S.L Coaching Moments',
    caption: 'Building confidence and discipline together',
    image: photo5,
  },
];
