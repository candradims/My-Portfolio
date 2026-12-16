import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { CertificatesSection } from '@/components/sections/CertificatesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { CertificateModal } from '@/components/ui/CertificateModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <div className="min-h-[100dvh] bg-[#f8fafc] text-slate-900 dark:bg-[#0b101b] dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CapabilitiesSection />
        <AboutSection />
        <CertificatesSection onSelectCertificate={setSelectedCertificate} />
        <ContactSection />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
