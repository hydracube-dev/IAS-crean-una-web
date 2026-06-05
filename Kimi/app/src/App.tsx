import NavHeader from './sections/NavHeader';
import HeroSection from './sections/HeroSection';
import MatchesSection from './sections/MatchesSection';
import VenuesSection from './sections/VenuesSection';
import TeamsSection from './sections/TeamsSection';
import ScheduleSection from './sections/ScheduleSection';
import WatchSection from './sections/WatchSection';
import CTASection from './sections/CTASection';
import FooterSection from './sections/FooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--dark-bg)] text-[var(--light-text)]">
      <NavHeader />
      <main>
        <HeroSection />
        <MatchesSection />
        <VenuesSection />
        <TeamsSection />
        <ScheduleSection />
        <WatchSection />
        <CTASection />
      </main>
      <FooterSection />
    </div>
  );
}
