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
import ParticlesBg from '@/components/ParticlesBg';
import StyleSettings from '@/components/StyleSettings';
import AIChatbot from '@/components/AIChatbot';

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
        <Certifications />
        <Education />
        <Contact />
      </div>
      
      {/* Footer bar */}
      <Footer />
    </main>
  );
}
