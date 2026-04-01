import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDesigns from './components/FeaturedDesigns';
import PromoSection from './components/PromoSection';
import GuideSection from './components/GuideSection';
import CommunitySection from './components/CommunitySection';
import Reviews from './components/Reviews';
import ReadySection from './components/ReadySection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FeaturedDesigns />
      <PromoSection />
      <GuideSection />
      <CommunitySection />
      <Reviews />
      <ReadySection />
      <Footer />
    </div>
  );
}
