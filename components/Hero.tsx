'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { ArrowDown, FileText } from 'lucide-react';
import Magnetic from '@/components/Magnetic';

export default function Hero() {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const typed = new Typed(el.current, {
      strings: ['Gen AI Engineer', 'Data Scientist', 'Data Analyst', 'AI/ML Engineer', 'Python Developer', 'RAG Specialist'],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const dispatchGlowEvent = (glowing: boolean) => {
    const event = new CustomEvent('heroButtonHover', { detail: { glowing } });
    window.dispatchEvent(event);
  };

  const handleScrollToProjects = () => {
    const target = document.querySelector('#projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden py-20 px-6">
      {/* Background Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 md:left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full blob-1 opacity-60 bg-accent-cyan/10 blur-[80px]" />
        <div className="absolute bottom-1/4 right-10 md:right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full blob-2 opacity-50 bg-accent-purple/8 blur-[80px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl text-center space-y-6 md:space-y-8 flex flex-col items-center">
        {/* Line 1 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-sm md:text-base text-text-secondary tracking-wider"
        >
          👋 Hey there, I&apos;m
        </motion.p>

        {/* Line 2 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold font-display tracking-tight text-gradient py-2"
        >
          Karan Kumar Motton
        </motion.h1>

        {/* Line 3 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="h-8 md:h-12 flex items-center justify-center"
        >
          <p className="text-xl sm:text-3xl md:text-4xl font-mono text-text-primary font-medium">
             A passionate <span ref={el} className="text-accent-cyan font-semibold" />
          </p>
        </motion.div>

        {/* Line 4 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed font-sans"
        >
          I build intelligent AI systems — from ML pipelines to full-stack LLM applications.
          Currently seeking entry-level roles in <span className="text-accent-cyan font-semibold">Generative AI</span>, <span className="text-accent-purple font-semibold">Data Science</span>, and <span className="text-accent-cyan font-semibold">Data Analytics</span>.
        </motion.p>

        {/* Line 5 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 w-full sm:w-auto"
        >
          <Magnetic>
            <button
              onClick={handleScrollToProjects}
              onMouseEnter={() => dispatchGlowEvent(true)}
              onMouseLeave={() => dispatchGlowEvent(false)}
              className="shimmer-btn w-full sm:w-auto px-8 py-3.5 rounded-full font-mono text-sm font-semibold text-white bg-gradient-to-r from-accent-cyan to-accent-purple hover:shadow-glow-cyan transition-all duration-300 flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
              download
              onMouseEnter={() => dispatchGlowEvent(true)}
              onMouseLeave={() => dispatchGlowEvent(false)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-mono text-sm font-semibold text-accent-cyan border border-accent-cyan hover:bg-accent-cyan/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Bouncing Chevron Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 select-none pointer-events-none opacity-60 z-10">
        <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 text-accent-cyan animate-bounce" />
      </div>

      {/* 3D Perspective Grid */}
      <div className="perspective-grid-container">
        <div className="perspective-grid" />
      </div>
    </section>
  );
}
