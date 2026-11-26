import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import ArticleModal from './components/ArticleModal';
import CaseStudyModal from './components/CaseStudyModal';
import Navbar from './components/Navbar';
import AboutSection from './components/sections/AboutSection';
import ClientExperienceSection from './components/sections/ClientExperienceSection';
import ContactSection from './components/sections/ContactSection';
import FaqSection from './components/sections/FaqSection';
import FeaturedProjectsSection from './components/sections/FeaturedProjectsSection';
import FooterSection from './components/sections/FooterSection';
import HeroSection from './components/sections/HeroSection';
import InsightsSection from './components/sections/InsightsSection';
import JourneySection from './components/sections/JourneySection';
import PersonalTouchSection from './components/sections/PersonalTouchSection';
import PhilosophySection from './components/sections/PhilosophySection';
import ProcessSection from './components/sections/ProcessSection';
import ProjectSliderSection from './components/sections/ProjectSliderSection';
import ServicesSection from './components/sections/ServicesSection';
import TechStackSection from './components/sections/TechStackSection';
import TransformationSection from './components/sections/TransformationSection';
import WhyWorkWithMeSection from './components/sections/WhyWorkWithMeSection';
import WordPressExpertiseSection from './components/sections/WordPressExpertiseSection';
import type { InsightArticle, ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  const handleProjectInquiry = (projectTitle: string) => {
    setActiveProject(null);
    setInquirySubject(projectTitle);
    setTimeout(() => {
      const contactEl = document.querySelector('#contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#071426] text-[#EAF1F8]">
        <Navbar />

        <main>
          {/* 1. Cinematic Hero */}
          <HeroSection />
          {/* 2. About Uzma */}
          <AboutSection />
          {/* 3. Professional Journey */}
          <JourneySection />
          {/* 4. Services */}
          <ServicesSection />
          {/* 5. Featured Projects */}
          <FeaturedProjectsSection onSelectProject={setActiveProject} />
          {/* 6. WordPress Expertise */}
          <WordPressExpertiseSection />
          {/* 7. Creative Process */}
          <ProcessSection />
          {/* 8. Design Philosophy */}
          <PhilosophySection />
          {/* 9. Technology Stack */}
          <TechStackSection />
          {/* 10. Website Transformation */}
          <TransformationSection />
          {/* 11. Client Experience */}
          <ClientExperienceSection />
          {/* 12. Why Work With Me */}
          <WhyWorkWithMeSection />
          {/* 13. Interactive Project Slider */}
          <ProjectSliderSection onInspectSliderProject={setActiveProject} />
          {/* 14. Development Insights */}
          <InsightsSection onSelectArticle={setActiveArticle} />
          {/* 15. Personal Touch */}
          <PersonalTouchSection />
          {/* 16. FAQ */}
          <FaqSection />
          {/* 17. Contact Section */}
          <ContactSection preselectedSubject={inquirySubject} />
        </main>

        {/* 18. Luxury Footer */}
        <FooterSection />

        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onInquire={handleProjectInquiry}
        />

        <ArticleModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
        />
      </div>
    </MotionConfig>
  );
}
