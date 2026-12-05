import HeroSection from "../components/sections/HeroSection.jsx";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";
import ResearchSection from "../components/sections/ResearchSection.jsx";
import AboutSection from "../components/sections/AboutSection.jsx";
import ResumeSection from "../components/sections/ResumeSection.jsx";

export default function HomePage({ expandedProjectSlug, onToggleProject }) {
  return (
    <div className="editorial">
      <HeroSection />
      <ProjectsSection
        expandedSlug={expandedProjectSlug}
        onToggleProject={onToggleProject}
      />
      <ResearchSection />
      <AboutSection />
      <ResumeSection />
    </div>
  );
}
