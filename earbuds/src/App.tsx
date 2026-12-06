import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Scene1 from './components/Scene1';
import Scene2 from './components/Scene2';
import FeaturesSection from './components/FeaturesSection';
import Scene3 from './components/Scene3';
import Scene4 from './components/Scene4';
import SpecsSection from './components/SpecsSection';
import Footer from './components/Footer';
import DustParticles from './components/DustParticles';
import FilmGrain from './components/FilmGrain';
import SceneDivider from './components/SceneDivider';
import SoundToggle from './components/SoundToggle';

import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';

function isAdminPath() {
  return window.location.pathname === '/admin';
}

function getToken() {
  try {
    return localStorage.getItem('admin_token') || '';
  } catch {
    return '';
  }
}

function getInitialAdminPath() {
  return typeof window !== 'undefined' ? window.location.pathname : '/';
}


export default function App() {
  const initialPath = getInitialAdminPath();
  const adminPath = initialPath === '/admin';
  if (adminPath) {
    const token = getToken();
    return token ? <Admin /> : <AdminLogin />;
  }


  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden w-full">
      {/* Global effects */}
      <DustParticles />
      <FilmGrain />

      {/* Navigation */}
      <Navbar />

      {/* Hero Landing */}
      <HeroSection />

      {/* Scene 1: The Monolith Rise */}
      <SceneDivider fromColor="teal" toColor="teal" />
      <Scene1 />

      {/* Scene 2: The Levitation & Split */}
      <SceneDivider fromColor="teal" toColor="cyber-orange" />
      <Scene2 />

      {/* Features */}
      <SceneDivider fromColor="cyber-orange" toColor="teal" />
      <FeaturesSection />

      {/* Scene 3: The Sonic Blast */}
      <SceneDivider fromColor="teal" toColor="teal-glow" />
      <Scene3 />

      {/* Scene 4: Hero Lineup & Branding */}
      <SceneDivider fromColor="teal-glow" toColor="teal" />
      <Scene4 />

      {/* Technical Specs */}
      <SceneDivider fromColor="teal" toColor="teal" />
      <SpecsSection />

      {/* Footer */}
      <Footer />

      {/* Sound toggle */}
      <SoundToggle />
    </div>
  );
}

