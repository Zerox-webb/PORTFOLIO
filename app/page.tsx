import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Dynamically import heavy client-only visual and interactive modules to minimize critical JS bundle
const ParticlesBg = dynamic(() => import('@/components/ParticlesBg'), { ssr: false });
const StyleSettings = dynamic(() => import('@/components/StyleSettings'), { ssr: false });
const AIChatbot = dynamic(() => import('@/components/AIChatbot'), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-bg-primary text-text-primary">
      {/* Global Background Particles mesh */}
      <ParticlesBg />
      
      {/* Dynamic Style and Pattern Selector Panel */}
      <StyleSettings />
      
      {/* Interactive AI Chatbot Widget */}
      <AIChatbot />
      
      {/* Navigation Headers */}
      <Navbar />
      
      {/* Sections Container */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </div>
      
      {/* Footer bar */}
      <Footer />
    </main>
  );
}
