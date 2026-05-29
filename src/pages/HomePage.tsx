import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import Features from '../components/Features';
import Workflow from '../components/Workflow';
import ResultsSection from '../components/ResultsSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white antialiased overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <Features />
        <Workflow />
        <ResultsSection />
      </main>
      <Footer />
    </div>
  );
}
