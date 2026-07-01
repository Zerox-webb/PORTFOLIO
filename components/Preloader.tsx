'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  
  const loadingTexts = [
    "INITIALIZING COGNITIVE ENGINE...",
    "MAPPING NEURAL PIPELINES...",
    "LOADING GENERATIVE MODELS...",
    "RESOLVING AGENT CONTEXT...",
    "SYSTEMS ONLINE"
  ];

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLoading(false);
      return;
    }

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        // Rapid increment with slight random jitter for realism
        const increment = Math.floor(Math.random() * 3) + 2;
        return Math.min(100, prev + increment);
      });
    }, 50);

    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary text-white select-none"
        >
          <div className="w-80 space-y-6 px-4">
            {/* Terminal title */}
            <div className="flex items-center space-x-2 font-mono text-xs text-text-muted">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse"></span>
              <span>kkm_agent_init.sh</span>
            </div>

            {/* Main Progress Text */}
            <div className="h-10 font-mono text-sm font-medium text-accent-cyan tracking-wider">
              {loadingTexts[textIndex]}
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full h-1 bg-bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-cyan to-accent-purple"
              />
            </div>

            {/* Percentage Indicator */}
            <div className="flex justify-between items-center font-mono text-xs text-text-secondary">
              <span>LOAD_STATE</span>
              <span className="text-white font-semibold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
