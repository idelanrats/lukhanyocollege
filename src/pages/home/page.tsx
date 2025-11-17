
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import LukhanyoHeroStrip from '../../components/feature/LukhanyoHeroStrip';
import AboutGovernanceSection from '../../components/feature/AboutGovernanceSection';
import AcademicsSection from '../../components/feature/AcademicsSection';
import EnhancedStatsSection from '../../components/feature/EnhancedStatsSection';
import TestimonialsSection from '../../components/feature/TestimonialsSection';
import NewsEventsSection from '../../components/feature/NewsEventsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <LukhanyoHeroStrip />
      <EnhancedStatsSection />
      <AboutGovernanceSection />
      <AcademicsSection />
      <TestimonialsSection />
      <NewsEventsSection />
      <Footer />
    </div>
  );
}
