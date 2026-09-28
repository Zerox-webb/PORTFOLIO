'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
      {/* Subtle top section divider */}
      <div className="max-w-6xl mx-auto mb-14 sm:mb-18">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            EDUCATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            My Academic Journey
          </h2>
        </div>

        {/* Cards Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 text-left">
          
          {/* Card 1: B.Tech */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className="glass-card p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-bg-primary/50 border border-accent-cyan/10 text-accent-cyan">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold font-display text-text-primary">
                      B.Tech, Information Technology
                    </h3>
                    <p className="font-mono text-xs text-accent-cyan mt-1">Rayat Bahra Institute Of Engineering & Nano-Technology</p>
                  </div>
                </div>
              </div>

              {/* Institution details */}
              <div className="space-y-3 text-sm text-text-secondary mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                  <span>Hoshiarpur, Punjab, India</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                  <span>Jun 2022 – Jun 2026 (Final Year)</span>
                </div>
              </div>
            </div>

            {/* CGPA display */}
            <div className="pt-6 border-t border-accent-cyan/10 flex justify-between items-center">
              <span className="font-mono text-xs text-text-secondary uppercase font-medium">Academic Standing</span>
              <div className="text-right">
                <span className="font-mono text-2xl font-bold text-accent-cyan">7.9</span>
                <span className="font-mono text-xs text-text-muted"> / 10 CGPA</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Class XII */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className="glass-card p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-bg-primary/50 border border-accent-cyan/10 text-accent-purple">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold font-display text-text-primary">
                      Class XII (Science)
                    </h3>
                    <p className="font-mono text-xs text-accent-purple mt-1">Govt. Senior Secondary School</p>
                  </div>
                </div>
              </div>

              {/* Institution details */}
              <div className="space-y-3 text-sm text-text-secondary mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                  <span>Baghpur Sataur, Hoshiarpur, Punjab</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-text-muted shrink-0 mt-0.5" />
                  <span>Apr 2021 – Mar 2022</span>
                </div>
              </div>
            </div>

            {/* stream description */}
            <div className="pt-6 border-t border-accent-cyan/10 flex justify-between items-center">
              <span className="font-mono text-xs text-text-secondary uppercase font-medium">Stream</span>
              <span className="font-mono text-sm font-semibold text-text-primary">Non-Medical (Science)</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
