'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="relative py-24 px-6 bg-bg-secondary/25" ref={containerRef}>
      <div className="max-w-4xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            Where I've worked
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-12 grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Vertical Line for Desktop & Mobile */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-bg-card">
            {/* Scroll-animated drawing line */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-accent-cyan to-accent-purple"
            />
          </div>

          {/* Experience Item */}
          {/* Empty column to push the experience item to the right on desktop */}
          <div className="hidden md:block md:col-span-6" />

          {/* Timeline Node Dot */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-8 z-10">
            <div className="w-[12px] h-[12px] bg-accent-cyan border-2 border-bg-primary rounded-full shadow-[0_0_12px_rgba(255,159,28,0.8)]" />
          </div>

          {/* Right Side Card (Mozohunt) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="col-span-12 md:col-span-6 pl-8 md:pl-10 text-left"
          >
            <div className="glass-card p-6 md:p-8 hover:border-accent-cyan/30 transition-all duration-300 relative">
              {/* Card Arrow pointing to the timeline */}
              <div className="absolute top-[32px] -left-[8px] md:-left-[9px] w-4 h-4 bg-bg-card border-b border-l border-accent-cyan/12 rotate-45 hidden md:block" />

              {/* Title & Company */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold font-display text-text-primary">
                    Management Trainee
                  </h3>
                  <div className="flex items-center gap-2 text-accent-cyan font-mono text-sm mt-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Mozohunt</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-text-secondary bg-bg-primary/40 px-2.5 py-1 rounded border border-accent-cyan/5 shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-text-secondary" />
                  <span>Mar 2026 – Jan 2026</span>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-3 font-sans text-sm md:text-base text-text-secondary">
                <div className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1" />
                  <p>Coordinated operations across a team of 5+ members.</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1" />
                  <p>Built Python-based automation scripts for reports and performance summaries.</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1" />
                  <p>Reduced reporting time by 25% through automation.</p>
                </div>
              </div>

              {/* Muted label indicating during studies */}
              <div className="mt-4 pt-3 border-t border-accent-cyan/10 font-mono text-[10px] text-text-muted">
                * Completed concurrently during undergraduate studies
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
