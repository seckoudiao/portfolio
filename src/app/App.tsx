import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FormationSection } from './components/FormationSection';
import { CompetencesSection } from './components/CompetencesSection';
import { ProjetsSection } from './components/ProjetsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FormationSection />
      <ProjetsSection />
      <CompetencesSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
}