import { useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { TealHighlightStrip } from './components/sections/TealHighlightStrip';
import { CoursesSection } from './components/sections/CoursesSection';
import { FacultySection } from './components/sections/FacultySection';
import { AchievementsMarquee } from './components/sections/AchievementsMarquee';
import { GallerySection } from './components/sections/GallerySection';
import { AdmissionFormSection } from './components/sections/AdmissionFormSection';
import { FloatingActions } from './components/common/FloatingActions';

const AdminPreviewModal = lazy(() =>
  import('./components/admin/AdminPreviewModal')
);

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F2239] overflow-x-clip">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <TealHighlightStrip />
          <CoursesSection onSelectCourse={setSelectedCourse} />
          <FacultySection />
          <AchievementsMarquee />
          <GallerySection />
          <AdmissionFormSection preselectedCourse={selectedCourse} />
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
