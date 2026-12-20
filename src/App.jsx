import { useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { CoursesSection } from './components/sections/CoursesSection';
import { FacultySection } from './components/sections/FacultySection';
import { AchievementsMarquee } from './components/sections/AchievementsMarquee';
import { GallerySection } from './components/sections/GallerySection';
import { InstagramSection } from './components/sections/InstagramSection';
import { AdmissionFormSection } from './components/sections/AdmissionFormSection';
import { ContactMapSection } from './components/sections/ContactMapSection';
import { FloatingActions } from './components/common/FloatingActions';

const AdminPreviewModal = lazy(() =>
  import('./components/admin/AdminPreviewModal')
);

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <CoursesSection onSelectCourse={setSelectedCourse} />
          <FacultySection />
          <AchievementsMarquee />
          <GallerySection />
          <InstagramSection />
          <AdmissionFormSection preselectedCourse={selectedCourse} />
          <ContactMapSection />
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />
        <FloatingActions />

        <Suspense fallback={null}>
          <AdminPreviewModal
            isOpen={adminOpen}
            onClose={() => setAdminOpen(false)}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
