'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, ChevronRight } from 'lucide-react';

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden bg-bg-secondary/25" ref={sectionRef}>
      {/* Subtle top section divider */}
      <div className="max-w-5xl mx-auto mb-14 sm:mb-18">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            Where I&apos;ve worked
          </h2>
        </div>

        {/* Timeline Items */}
        <div className="space-y-12 relative mt-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-bg-card">
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-accent-cyan to-accent-purple"
            />
          </div>

          {/* Item 1: Coder Roots */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-6 z-10">
              <div className="w-[12px] h-[12px] bg-accent-cyan border-2 border-bg-primary rounded-full shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.8)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="col-span-12 md:col-span-6 pl-8 md:pl-0 md:pr-10 md:text-right"
            >
              <div className="glass-card p-6 md:p-8 hover:border-accent-cyan/30 transition-all duration-300 relative">
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row justify-between items-start md:items-end lg:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-display text-text-primary">
                      AI & Data Science Intern
                    </h3>
                    <div className="flex items-center gap-2 text-accent-cyan font-mono text-sm mt-1 md:justify-end">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Coder Roots</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 font-sans text-sm md:text-base text-text-secondary">
                  <div className="flex items-start gap-2.5 md:flex-row-reverse md:text-right">
                    <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1 md:rotate-180" />
                    <p>Worked on AI, Data Science, Data Analytics, and Generative AI projects.</p>
                  </div>
                  <div className="flex items-start gap-2.5 md:flex-row-reverse md:text-right">
                    <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1 md:rotate-180" />
                    <p>Built ML models and dashboards using Python, SQL, Pandas, Scikit-learn, Power BI, and Tableau.</p>
                  </div>
                  <div className="flex items-start gap-2.5 md:flex-row-reverse md:text-right">
                    <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1 md:rotate-180" />
                    <p>Developed LLM/RAG applications with LangChain and FastAPI.</p>
                  </div>
                  <div className="flex items-start gap-2.5 md:flex-row-reverse md:text-right">
                    <ChevronRight className="w-4 h-4 text-accent-cyan shrink-0 mt-1 md:rotate-180" />
                    <p>Performed data preprocessing, model development, and AI application deployment.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="hidden md:block md:col-span-6" />
          </div>

          {/* Item 2: Mozohunt */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="hidden md:block md:col-span-6" />
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-6 z-10">
              <div className="w-[12px] h-[12px] bg-accent-purple border-2 border-bg-primary rounded-full shadow-[0_0_12px_rgba(var(--accent-purple-rgb),0.8)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="col-span-12 md:col-span-6 pl-8 md:pl-10 text-left"
            >
              <div className="glass-card p-6 md:p-8 hover:border-accent-purple/30 transition-all duration-300 relative">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-display text-text-primary">
                      Management Trainee
                    </h3>
                    <div className="flex items-center gap-2 text-accent-purple font-mono text-sm mt-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Mozohunt</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 font-sans text-sm md:text-base text-text-secondary">
                  <div className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent-purple shrink-0 mt-1" />
                    <p>Coordinated operations across a team of 5+ members and prepared Python-based reports.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent-purple shrink-0 mt-1" />
                    <p>Automated reporting workflows and performance summaries using Python scripts.</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent-purple shrink-0 mt-1" />
                    <p>Reduced reporting time by 25% through process automation.</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-accent-purple/10 font-mono text-[10px] text-text-muted">
                  * Completed concurrently during undergraduate studies
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
