'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Award, FolderGit, Clock } from 'lucide-react';

export default function About() {
  const [isGlowing, setIsGlowing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // References for zero-jank direct DOM updates and physics tracking
  const avatarRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const centerRef = useRef({ x: 0, y: 0 });
  const lastAngleRef = useRef(0);
  const lastTimeRef = useRef(0);
  const recentMovesRef = useRef<{ degPerFrame: number; time: number }[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const idleDirectionRef = useRef(1); // 1 = clockwise, -1 = counter-clockwise

  // Physics constants
  const FRICTION = 0.975;
  const IDLE_SPEED = 0.08; // extremely subtle idle rotation drift (~4.8 deg/sec)
  const MAX_VELOCITY = 45; // clamp max angular velocity (~2700 deg/sec)

  // Direct GPU transform update on the spinner DOM node (zero React virtual DOM re-renders)
  const updateTransform = (deg: number) => {
    if (spinnerRef.current) {
      spinnerRef.current.style.transform = `rotate(${deg}deg)`;
    }
  };

  // requestAnimationFrame momentum & idle loop
  const startAnimationLoop = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }

    const loop = () => {
      if (isDraggingRef.current) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Momentum deceleration phase
      if (Math.abs(velocityRef.current) > (prefersReducedMotion ? 0.02 : IDLE_SPEED)) {
        rotationRef.current += velocityRef.current;
        velocityRef.current *= FRICTION;
        updateTransform(rotationRef.current);
        rafIdRef.current = requestAnimationFrame(loop);
      } else if (!prefersReducedMotion) {
        // Smoothly settle into subtle idle drift preserving spin direction
        rotationRef.current += IDLE_SPEED * idleDirectionRef.current;
        updateTransform(rotationRef.current);
        rafIdRef.current = requestAnimationFrame(loop);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(loop);
  }, []);

  // Start subtle idle loop on mount, clean up on unmount
  useEffect(() => {
    startAnimationLoop();
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [startAnimationLoop]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only respond to primary click/touch
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    // Immediately stop ongoing momentum or idle animation
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    velocityRef.current = 0;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // safe fallback for older browsers
    }

    const rect = avatarRef.current?.getBoundingClientRect();
    if (!rect) return;

    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    const dx = e.clientX - centerRef.current.x;
    const dy = e.clientY - centerRef.current.y;
    lastAngleRef.current = Math.atan2(dy, dx) * (180 / Math.PI);
    lastTimeRef.current = performance.now();
    recentMovesRef.current = [];
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - centerRef.current.x;
    const dy = e.clientY - centerRef.current.y;
    if (dx === 0 && dy === 0) return;

    const currentAngle = Math.atan2(dy, dx) * (180 / Math.PI);
    let deltaAngle = currentAngle - lastAngleRef.current;

    // Correct wrap-around jump across the -180 / +180 boundary
    while (deltaAngle > 180) deltaAngle -= 360;
    while (deltaAngle < -180) deltaAngle += 360;

    rotationRef.current += deltaAngle;
    updateTransform(rotationRef.current);

    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 0) {
      // Angular velocity normalized to 60fps frame delta (~16.67ms)
      const degPerFrame = (deltaAngle / dt) * 16.67;
      recentMovesRef.current.push({ degPerFrame, time: now });
      // Keep last 80ms window of moves to accurately capture release flick
      recentMovesRef.current = recentMovesRef.current.filter((m) => now - m.time < 80);
    }

    if (deltaAngle !== 0) {
      idleDirectionRef.current = deltaAngle > 0 ? 1 : -1;
    }

    lastAngleRef.current = currentAngle;
    lastTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // safe fallback
    }

    const now = performance.now();
    const recent = recentMovesRef.current.filter((m) => now - m.time < 80);
    let releaseVelocity = 0;
    if (recent.length > 0) {
      const sum = recent.reduce((acc, m) => acc + m.degPerFrame, 0);
      releaseVelocity = sum / recent.length;
    }

    if (releaseVelocity !== 0) {
      idleDirectionRef.current = releaseVelocity > 0 ? 1 : -1;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      velocityRef.current = 0;
      return;
    }

    // Clamp velocity and launch momentum RAF loop
    velocityRef.current = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, releaseVelocity));
    startAnimationLoop();
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current && !e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      handlePointerUp(e);
    }
  };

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
    <section id="about" className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
      {/* Subtle top section divider */}
      <div className="max-w-6xl mx-auto mb-14 sm:mb-18">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      {/* Background Glow Effect triggered by Hero actions */}
      <div 
        className={`absolute inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-700 ease-in-out ${
          isGlowing ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-accent-cyan/15 to-accent-purple/15 blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 font-sans">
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
              {/* Circular Avatar Spinner Container */}
              <div
                ref={avatarRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerLeave}
                title="Drag or swipe to spin"
                aria-label="Interactive dial spinner, drag to spin"
                className={`w-48 h-48 md:w-56 md:h-56 rounded-full relative overflow-hidden select-none touch-none flex items-center justify-center transition-all duration-300 ${
                  isDragging
                    ? 'cursor-grabbing scale-[1.03] shadow-[0_0_35px_rgba(var(--accent-cyan-rgb),0.55)]'
                    : 'cursor-grab shadow-lg shadow-black/40 hover:shadow-[0_0_22px_rgba(var(--accent-cyan-rgb),0.3)]'
                }`}
              >
                {/* Rotating Spinner (Gradient + Decorative Elements Rotate Together) */}
                <div
                  ref={spinnerRef}
                  className="absolute inset-0 rounded-full w-full h-full will-change-transform pointer-events-none"
                  style={{ transform: 'rotate(0deg)' }}
                >
                  {/* Base Cyan-to-Purple Gradient */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple" />

                  {/* Rotating Conic Gradient Shimmer */}
                  <div
                    className="absolute inset-0 rounded-full opacity-40 mix-blend-overlay"
                    style={{
                      background: `conic-gradient(from 0deg, rgba(255, 255, 255, 0.6) 0deg, transparent 50deg, rgba(var(--accent-cyan-rgb), 0.4) 180deg, rgba(var(--accent-purple-rgb), 0.5) 270deg, rgba(255, 255, 255, 0.6) 360deg)`,
                    }}
                  />

                  {/* Layered Radial Vignette & Shading */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(0, 0, 0, 0.18) 0%, transparent 60%, rgba(0, 0, 0, 0.35) 100%)',
                    }}
                  />

                  {/* Concentric Decorative Rings */}
                  <div className="absolute inset-2 md:inset-2.5 rounded-full border border-white/25" />
                  <div className="absolute inset-3.5 md:inset-4 rounded-full border border-dashed border-white/20" />
                  <div className="absolute inset-7 md:inset-8 rounded-full border border-white/10" />

                  {/* Circumference Ticks & Dots SVG */}
                  <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100">
                    {/* 24 Perimeter Ticks */}
                    {Array.from({ length: 24 }).map((_, i) => (
                      <line
                        key={`tick-${i}`}
                        x1="50"
                        y1="2.5"
                        x2="50"
                        y2={i % 6 === 0 ? '8.5' : i % 2 === 0 ? '6.5' : '4.5'}
                        stroke="currentColor"
                        strokeWidth={i % 6 === 0 ? '1.4' : '0.75'}
                        className="text-white"
                        transform={`rotate(${i * 15} 50 50)`}
                      />
                    ))}
                    {/* 4 Cardinal Accent Dots */}
                    {[0, 90, 180, 270].map((deg) => (
                      <circle
                        key={`dot-${deg}`}
                        cx="50"
                        cy="10.5"
                        r="1.2"
                        fill="white"
                        transform={`rotate(${deg} 50 50)`}
                      />
                    ))}
                  </svg>

                  {/* Primary Highlight Indicator Tick at 12 o'clock */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.95)]" />
                </div>

                {/* Name - Perfectly centered, fixed upright and readable at all times */}
                <span className="relative z-20 font-display font-bold text-5xl md:text-6xl text-white tracking-wide select-none pointer-events-none drop-shadow-[0_3px_12px_rgba(0,0,0,0.6)]">
                  KARAN
                </span>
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
                <span className="font-mono text-xs font-bold text-accent-mid mt-1">B.Tech, 2026</span>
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
                I&apos;m a Graduate B.Tech Information Technology student from Rayat Bahra Group Of Institutes, Hoshiarpur, specializing in Information Technology.
              </p>
              <p>
                From building RAG pipelines with LangChain and Llama 3, to engineering OCR-based prescription readers, I love working at the intersection of real-world problems and cutting-edge AI.
              </p>
              <p>
                I&apos;ve achieved up to 88% model accuracy on real-world datasets and automated reporting workflows that cut turnaround time by 25%.
              </p>
              <p className="font-semibold text-text-primary">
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
