'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Award, FolderGit, Clock } from 'lucide-react';

export default function About() {
  const [isGlowing, setIsGlowing] = useState(false);

  useEffect(() => {
    const handleHoverChange = (e: any) => {
      if (e.detail && typeof e.detail.glowing === 'boolean') {
        setIsGlowing(e.detail.glowing);
      }
    };
    window.addEventListener('heroButtonHover', handleHoverChange as EventListener);
    return () => window.removeEventListener('heroButtonHover', handleHoverChange as EventListener);
  }, []);

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden">
      {/* Background Glow Effect triggered by Hero actions */}
      <div 
        className={`absolute inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-700 ease-in-out ${
          isGlowing ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-accent-cyan/15 to-accent-purple/15 blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Avatar & Floating badges */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center relative py-8"
          >
            {/* Main Avatar Glass Card */}
            <div 
              className={`glass-card w-72 h-72 md:w-80 md:h-80 flex flex-col items-center justify-center relative select-none transition-all duration-500 ${
                isGlowing 
                  ? 'border-accent-cyan/50 shadow-[0_0_35px_rgba(var(--accent-cyan-rgb),0.35)] scale-[1.02]' 
                  : ''
              }`}
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center shadow-lg shadow-black/40">
                <span className="font-display font-bold text-5xl md:text-6xl text-white tracking-wide">KARAN</span>
              </div>
            </div>

            {/* Floating badge 1: CGPA */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute top-4 -left-2 md:-left-8 glass-card px-4 py-2.5 flex items-center gap-2 shadow-lg transition-all duration-500 ${
                isGlowing ? 'border-accent-cyan/50 shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.25)] scale-105' : ''
              }`}
            >
              <Award className="w-4 h-4 text-accent-cyan" />
              <div className="flex flex-col text-left">
                <span className="font-mono text-[10px] text-text-secondary leading-none">CGPA</span>
                <span className="font-mono text-xs font-bold text-accent-cyan mt-1">7.9 / 10</span>
              </div>
            </motion.div>

            {/* Floating badge 2: Projects */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className={`absolute bottom-6 -right-2 md:-right-6 glass-card px-4 py-2.5 flex items-center gap-2 shadow-lg transition-all duration-500 ${
                isGlowing ? 'border-accent-purple/50 shadow-[0_0_20px_rgba(var(--accent-purple-rgb),0.25)] scale-105' : ''
              }`}
            >
              <FolderGit className="w-4 h-4 text-accent-purple" />
              <div className="flex flex-col text-left">
                <span className="font-mono text-[10px] text-text-secondary leading-none">Portfolio</span>
                <span className="font-mono text-xs font-bold text-accent-purple mt-1">3 Projects</span>
              </div>
            </motion.div>

            {/* Floating badge 3: Year */}
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className={`absolute bottom-0 left-4 md:-left-4 glass-card px-4 py-2.5 flex items-center gap-2 shadow-lg transition-all duration-500 ${
                isGlowing ? 'border-accent-mid/50 shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.25)] scale-105' : ''
              }`}
            >
              <Clock className="w-4 h-4 text-accent-mid" />
              <div className="flex flex-col text-left">
                <span className="font-mono text-[10px] text-text-secondary leading-none">Graduation</span>
                <span className="font-mono text-xs font-bold text-white mt-1">B.Tech, 2026</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Text Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                ABOUT ME
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
                Turning data into decisions with AI
              </h2>
            </div>

            <div className="space-y-4 text-text-secondary font-sans leading-relaxed text-sm sm:text-base">
              <p>
                I'm a Graduate B.Tech Information Technology student from Rayat Bahra Group Of Institutes, Hoshiarpur, specializing in Information Technology.
              </p>
              <p>
                From building RAG pipelines with LangChain and Llama 3, to engineering OCR-based prescription readers, I love working at the intersection of real-world problems and cutting-edge AI.
              </p>
              <p>
                I've achieved up to 88% model accuracy on real-world datasets and automated reporting workflows that cut turnaround time by 25%.
              </p>
              <p className="font-semibold text-white">
                I speak three languages: Hindi, Punjabi and English.
              </p>
            </div>

            {/* Target Roles Banner */}
            <div className="p-4 rounded-xl glass-card border border-accent-cyan/30 bg-accent-cyan/5 flex flex-col sm:flex-row items-start sm:items-center gap-3 shadow-md">
              <div className="flex items-center gap-2 shrink-0">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">Actively Seeking Roles:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-md bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 font-mono text-xs font-semibold">
                  AI/ML Engineer
                </span>
                <span className="px-2.5 py-1 rounded-md bg-accent-purple/15 text-accent-purple border border-accent-purple/30 font-mono text-xs font-semibold">
                  Data Science
                </span>
                <span className="px-2.5 py-1 rounded-md bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 font-mono text-xs font-semibold">
                  Data Analytics
                </span>
              </div>
            </div>

            {/* Badges row */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-accent-cyan/10 font-mono text-xs sm:text-sm text-text-secondary">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-accent-cyan shrink-0" />
                <span>Hoshiarpur, PB, IN</span>
              </div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4.5 h-4.5 text-accent-purple shrink-0" />
                <span>B.Tech IT (2026)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4.5 h-4.5 text-accent-mid shrink-0" />
                <span className="text-accent-cyan font-medium">Open to roles</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
