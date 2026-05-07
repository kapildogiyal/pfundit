import Navbar from './components/Navbar';
import HeroSection from './components/hero/HeroSection';
import MissionSection from './components/MissionSection';
import ThesisSection from './components/ThesisSection';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <ThesisSection />
    </div>
  );
}

export default App;
