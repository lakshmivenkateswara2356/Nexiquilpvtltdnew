import { useState, useEffect } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { GlowCursor } from './components/effects/GlowCursor';
import { BackgroundEffects } from './components/effects/BackgroundEffects';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { CareerExamPage } from './pages/CareerExamPage';
import { CareerResultPage } from './pages/CareerResultPage';
import { TalentPage } from './pages/TalentPage';
import { ContactPage } from './pages/ContactPage';

function PageSwitch() {
  const { page } = useNavigation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [page]);

  const CurrentPage = () => {
    switch (page) {
      case 'about':
        return <AboutPage />;
      case 'careers':
        return <CareersPage />;
      case 'career-exam':
        return <CareerExamPage />;
      case 'career-result':
        return <CareerResultPage />;
      case 'talent':
        return <TalentPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <main
      className={`transition-all duration-500 min-h-screen ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <CurrentPage />
    </main>
  );
}

export function App() {
  return (
    <NavigationProvider>
      <div className="relative min-h-screen text-slate-100 selection:bg-aqua-400 selection:text-navy-950 font-sans">
        <GlowCursor />
        <BackgroundEffects />
        <Navbar />
        <PageSwitch />
        <Footer />
      </div>
    </NavigationProvider>
  );
}

export default App;
