'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Magnetic from '@/components/Magnetic';
import HeroAIBackground from '@/components/HeroAIBackground';

// Words breakdown for the compressed typographic expansion
const NAME_WORDS = [
  { word: 'KARAN', id: 'karan' },
  { word: 'KUMAR', id: 'kumar' },
  { word: 'MOTTON', id: 'motton' },
];

const ROLES = [
  'Python Developer',
  'Generative AI Engineer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const streakRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spaceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedRoleText, setDisplayedRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse coordinate interpolation refs for 60fps direct DOM manipulation (zero React re-renders)
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    active: false,
  });
  const rafIdRef = useRef<number | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReducedMotion);
  }, []);

  // Smooth typewriter effect for the cycling role text
  useEffect(() => {
    if (reducedMotion) {
      setDisplayedRoleText(ROLES[currentRoleIndex]);
      return;
    }

    const currentFullText = ROLES[currentRoleIndex];
    let typingTimer: NodeJS.Timeout;

    if (!isDeleting && displayedRoleText === currentFullText) {
      typingTimer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedRoleText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      const speed = isDeleting ? 35 : 75;
      typingTimer = setTimeout(() => {
        const nextText = isDeleting
          ? currentFullText.substring(0, displayedRoleText.length - 1)
          : currentFullText.substring(0, displayedRoleText.length + 1);
        setDisplayedRoleText(nextText);
      }, speed);
    }

    return () => clearTimeout(typingTimer);
  }, [displayedRoleText, isDeleting, currentRoleIndex, reducedMotion]);

  // Magnetic Typography Expansion animation loop (rAF)
  const animateTypography = useCallback(() => {
    const m = mouseRef.current;
    // Smooth lerp interpolation with slight inertia (0.14)
    m.x += (m.targetX - m.x) * 0.14;
    m.y += (m.targetY - m.y) * 0.14;

    const isHoverActive = m.active && m.x > -500;
    const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
    // Desktop: 220-280px (260), Tablet: 160-220px (190), Mobile: 100-150px (130)
    const RADIUS = width < 640 ? 130 : width < 1024 ? 190 : 260;

    // 1. Update Soft Radial Spotlight position and opacity (Spec 15)
    if (spotlightRef.current) {
      if (isHoverActive) {
        spotlightRef.current.style.opacity = '1';
        spotlightRef.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      } else {
        spotlightRef.current.style.opacity = '0';
      }
    }

    // 3. Update each individual letter according to circular distance from cursor
    const isMobileScreen = width < 640;
    letterRefs.current.forEach((letterEl, idx) => {
      if (!letterEl) return;
      const streakEl = streakRefs.current[idx];

      if (!isHoverActive) {
        // Natural resting state: ultra-compressed, tall, tightly packed, dark amber/bronze
        letterEl.style.transform = 'scaleX(0.38)';
        letterEl.style.margin = '0 -0.14em';
        letterEl.style.color = '#B8834C';
        letterEl.style.opacity = '0.48';
        letterEl.style.textShadow = 'none';
        letterEl.style.fontWeight = '700';

        if (streakEl) {
          streakEl.style.opacity = '0.12';
          streakEl.style.height = '55%';
        }
        return;
      }

      const rect = letterEl.getBoundingClientRect();
      const charX = rect.left + rect.width / 2;
      const charY = rect.top + rect.height / 2;
      const dist = Math.hypot(m.x - charX, m.y - charY);

      if (dist < RADIUS) {
        // Normalized circular proximity (0 = boundary, 1 = directly under cursor)
        const p = 1 - dist / RADIUS;
        // Smoothstep cubic easing: cubic-bezier(0.22, 1, 0.36, 1) approximation
        const easeP = p * p * (3 - 2 * p);

        // Fluid expansion: scaleX(0.38) -> scaleX(0.98)
        const scaleX = 0.38 + easeP * 0.60;
        // Natural letter spacing: tight -0.14em -> open +0.005em
        const margin = -0.14 + easeP * 0.145;
        // Opacity transition: 0.48 -> 1.0
        const opacity = 0.48 + easeP * 0.52;

        // Color transition: from dark bronze (#B8834C / rgb(184, 131, 76)) to warm ivory (#F5F1E8 / rgb(245, 241, 232))
        const r = Math.round(184 + easeP * (245 - 184));
        const g = Math.round(131 + easeP * (241 - 131));
        const b = Math.round(76 + easeP * (232 - 76));

        letterEl.style.transform = `scaleX(${scaleX.toFixed(3)})`;
        letterEl.style.margin = `0 ${margin.toFixed(3)}em`;
        letterEl.style.color = `rgb(${r}, ${g}, ${b})`;
        letterEl.style.opacity = opacity.toFixed(3);
        letterEl.style.fontWeight = easeP > 0.45 ? '800' : '700';

        // Organic warm amber / orange glow around active letters
        if (easeP > 0.10) {
          const glowAlpha1 = (0.65 * easeP).toFixed(2);
          const glowAlpha2 = (0.35 * easeP).toFixed(2);
          const innerAlpha = (0.45 * easeP).toFixed(2);
          letterEl.style.textShadow = `0 0 18px rgba(255, 157, 28, ${glowAlpha1}), 0 0 38px rgba(255, 122, 24, ${glowAlpha2}), 0 0 4px rgba(245, 241, 232, ${innerAlpha})`;
        } else {
          letterEl.style.textShadow = 'none';
        }

        // Vertical Light Streak illumination
        if (streakEl) {
          streakEl.style.opacity = (0.12 + easeP * 0.68).toFixed(2);
          streakEl.style.height = `${(55 + easeP * 40).toFixed(1)}%`;
        }
      } else {
        // Outside the localized magnetic radius: remains compressed, tight and dark
        letterEl.style.transform = 'scaleX(0.38)';
        letterEl.style.margin = '0 -0.14em';
        letterEl.style.color = '#B8834C';
        letterEl.style.opacity = '0.48';
        letterEl.style.textShadow = 'none';
        letterEl.style.fontWeight = '700';

        if (streakEl) {
          streakEl.style.opacity = '0.12';
          streakEl.style.height = '55%';
        }
      }
    });

    // 4. Update word spaces: 0px resting (no gap), expands only when cursor nears word boundaries
    spaceRefs.current.forEach((spaceEl) => {
      if (!spaceEl) return;
      if (!isHoverActive) {
        spaceEl.style.width = '0px';
        return;
      }
      const rect = spaceEl.getBoundingClientRect();
      const spaceX = rect.left + rect.width / 2;
      const spaceY = rect.top + rect.height / 2;
      const dist = Math.hypot(m.x - spaceX, m.y - spaceY);

      if (dist < RADIUS) {
        const p = 1 - dist / RADIUS;
        const easeP = p * p * (3 - 2 * p);
        // Expands smoothly from 0px (visually contiguous) to ~26px (natural word spacing)
        spaceEl.style.width = `${(easeP * 26).toFixed(1)}px`;
      } else {
        spaceEl.style.width = '0px';
      }
    });

    rafIdRef.current = requestAnimationFrame(animateTypography);
  }, []);

  // Start continuous rAF interaction loop
  useEffect(() => {
    if (reducedMotion) return;
    rafIdRef.current = requestAnimationFrame(animateTypography);
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [animateTypography, reducedMotion]);

  // Pointer event handlers tracking smooth cursor position
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    mouseRef.current.targetX = e.clientX;
    mouseRef.current.targetY = e.clientY;
    mouseRef.current.active = true;
  };

  const handlePointerLeave = () => {
    mouseRef.current.targetX = -1000;
    mouseRef.current.targetY = -1000;
    mouseRef.current.active = false;
  };

  // Touch event handlers for mobile and tablet touch devices
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (reducedMotion || !e.touches[0]) return;
    mouseRef.current.targetX = e.touches[0].clientX;
    mouseRef.current.targetY = e.touches[0].clientY;
    mouseRef.current.active = true;
  };

  const handleTouchEnd = () => {
    mouseRef.current.targetX = -1000;
    mouseRef.current.targetY = -1000;
    mouseRef.current.active = false;
  };

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dispatchGlowEvent = (glowing: boolean) => {
    const event = new CustomEvent('heroButtonHover', { detail: { glowing } });
    window.dispatchEvent(event);
  };

  let globalLetterCounter = 0;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between items-center overflow-hidden bg-[#070707] text-[#F5F1E8] pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 lg:pb-10 px-4 sm:px-6 lg:px-8 xl:px-10 select-none"
    >
      {/* 1. Soft Circular Radial Cursor Light (Spec 15: subtle warm glow) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[360px] h-[360px] -mt-[180px] -ml-[180px] pointer-events-none z-10 opacity-0 transition-opacity duration-500 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 157, 28, 0.035) 0%, rgba(255, 157, 28, 0.01) 40%, transparent 70%)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Futuristic Cinematic AI Background Atmosphere (Layers 0 to 5) */}
      <HeroAIBackground mouseRef={mouseRef} reducedMotion={reducedMotion} />

      {/* 2. Side Tech Labels (HUD annotations on left/right edges) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col gap-9 absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-widest text-[#9A948A]/45 select-none pointer-events-none z-20"
      >
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] rotate-180 hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>PYTHON</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-[#FF9D1C]/25 to-transparent mx-auto" />
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] rotate-180 hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>GEN AI</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-[#FF9D1C]/25 to-transparent mx-auto" />
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] rotate-180 hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>RAG</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col gap-9 absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-widest text-[#9A948A]/45 select-none pointer-events-none z-20"
      >
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>LLM</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-[#FF9D1C]/25 to-transparent mx-auto" />
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>DATA SCIENCE</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-[#FF9D1C]/25 to-transparent mx-auto" />
        <div className="flex items-center gap-1.5 [writing-mode:vertical-lr] hover:text-[#FF9D1C] transition-colors">
          <span className="text-[#FF9D1C]/50">[</span>
          <span>DEEP LEARNING</span>
          <span className="text-[#FF9D1C]/50">]</span>
        </div>
      </div>


      {/* 4. Hero Content Composition: Vertically centered in remaining space */}
      <div className="relative z-20 max-w-6xl mx-auto flex flex-col items-center text-center w-full my-auto py-2 sm:py-4">
        
        {/* Top HUD Row */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full flex items-center justify-between font-mono text-[11px] sm:text-xs text-[#9A948A] tracking-wider px-2 sm:px-4 max-w-3xl mb-3 sm:mb-4"
        >
          {/* Left: AI/ML Engineer with small amber line */}
          <div className="flex items-center gap-2">
            <span className="w-5 sm:w-6 h-[1.5px] bg-[#FF9D1C] inline-block" />
            <span className="text-[#FF9D1C] font-semibold tracking-widest">AI / ML ENGINEER</span>
          </div>

          {/* Right: Interactive typography HUD indicator */}
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#F5F1E8]/80 border border-[#FF9D1C]/30 bg-[#FF9D1C]/8 px-2.5 py-0.5 rounded-full shadow-[0_0_12px_rgba(255,157,28,0.1)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9D1C] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9D1C]" />
            </span>
            <span className="tracking-wide uppercase">[ CURSOR REVEAL TYPOGRAPHY ]</span>
          </div>
        </motion.div>

        {/* Introduction: Exactly 8-12px above the main name */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="font-mono text-xs sm:text-sm tracking-widest text-[#9A948A] uppercase mb-2 sm:mb-2.5"
        >
          👋 Hey there, I&apos;m
        </motion.p>

        {/* 5. MAIN TYPOGRAPHY: Tightly compressed, massive editorial name */}
        <div
          ref={containerRef}
          className="relative w-full my-0 py-0 flex items-center justify-center overflow-visible"
        >

          {/* Screen Reader Semantic Title */}
          <h1 className="sr-only">Karan Kumar Motton</h1>

          {/* Rendered Interactive Typography Lens */}
          {reducedMotion ? (
            /* Reduced Motion Fallback: elegant static headline */
            <div className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-editorial font-bold tracking-tight text-gradient py-1">
              KARAN KUMAR MOTTON
            </div>
          ) : (
            /* Interactive Magnetic Typography Expansion: tightly packed KARANKUMARMOTTON */
            <div
              aria-hidden="true"
              className="flex items-center justify-center flex-wrap sm:flex-nowrap w-full overflow-visible"
              style={{
                fontSize: 'clamp(4.5rem, 10vw, 11rem)',
                lineHeight: 0.88,
              }}
            >
              {NAME_WORDS.map((wordObj, wordIndex) => (
                <React.Fragment key={wordObj.id}>
                  {/* Word Characters Container */}
                  <span className="inline-flex items-center flex-nowrap overflow-visible">
                    {wordObj.word.split('').map((char) => {
                      const charIndex = globalLetterCounter++;
                      return (
                        <span
                          key={charIndex}
                          ref={(el) => {
                            letterRefs.current[charIndex] = el;
                          }}
                          className="relative inline-block font-editorial font-bold uppercase select-none cursor-default will-change-transform transition-[color,text-shadow] duration-150 ease-out"
                          style={{
                            display: 'inline-block',
                            transform: 'scaleX(0.38)',
                            transformOrigin: 'center center',
                            color: '#B8834C',
                            opacity: 0.48,
                            margin: '0 -0.14em',
                            lineHeight: 0.88,
                          }}
                        >
                          {/* Subtle vertical scanning light streak behind character */}
                          <span
                            ref={(el) => {
                              streakRefs.current[charIndex] = el;
                            }}
                            aria-hidden="true"
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1.5px] h-[55%] bg-gradient-to-b from-transparent via-[#FF9D1C]/35 to-transparent pointer-events-none -z-10 transition-[height,opacity] duration-150 ease-out"
                            style={{ opacity: 0.12 }}
                          />
                          {char}
                        </span>
                      );
                    })}
                  </span>

                  {/* Dynamic Gap Between Words: 0px resting (no gap), expands only on cursor proximity */}
                  {wordIndex < NAME_WORDS.length - 1 && (
                    <span
                      ref={(el) => {
                        spaceRefs.current[wordIndex] = el;
                      }}
                      className="inline-block transition-[width] duration-150 ease-out pointer-events-none"
                      style={{ width: '0px' }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* 6. Role Typing Line: Exactly 8-14px below the name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-2.5 sm:mt-3 h-8 sm:h-9 flex items-center justify-center font-mono text-lg sm:text-2xl md:text-3xl font-medium text-[#F5F1E8]"
        >
          <span>I&apos;m a&nbsp;</span>
          <span className="text-[#FF9D1C] font-semibold">
            {displayedRoleText}
          </span>
          <span className="text-[#FF9D1C] animate-pulse ml-0.5 font-light">|</span>
        </motion.div>

        {/* 7. Description Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-4 sm:mt-5 max-w-[720px] text-sm sm:text-base md:text-lg text-[#9A948A] leading-relaxed font-sans px-4"
        >
          I build intelligent AI systems using Machine Learning, Generative AI, RAG, and LLM technologies.
        </motion.p>

        {/* 8. Technology Line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="mt-3.5 sm:mt-4 flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 font-mono text-xs sm:text-sm text-[#FF9D1C] font-medium tracking-wide px-2"
        >
          <span>Python</span>
          <span className="text-[#8C6538]/70 select-none">•</span>
          <span>LangChain</span>
          <span className="text-[#8C6538]/70 select-none">•</span>
          <span>FastAPI</span>
          <span className="text-[#8C6538]/70 select-none">•</span>
          <span>TensorFlow</span>
          <span className="text-[#8C6538]/70 select-none">•</span>
          <span>MongoDB</span>
        </motion.div>

        {/* 9. CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <Magnetic>
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              onMouseEnter={() => dispatchGlowEvent(true)}
              onMouseLeave={() => dispatchGlowEvent(false)}
              className="group relative px-8 py-3.5 rounded-full font-mono text-sm font-semibold text-white bg-gradient-to-r from-[#FF9D1C] to-[#FF7A18] hover:shadow-[0_0_30px_rgba(255,157,28,0.45)] hover:-translate-y-[3px] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D1C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070707]"
            >
              <span>Explore Projects</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </Magnetic>

          <Magnetic>
            <a
              href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
              download
              onMouseEnter={() => dispatchGlowEvent(true)}
              onMouseLeave={() => dispatchGlowEvent(false)}
              className="group relative px-8 py-3.5 rounded-full font-mono text-sm font-semibold text-[#F5F1E8] border border-[#FF9D1C]/50 bg-transparent hover:bg-[#FF9D1C]/10 hover:border-[#FF9D1C] hover:shadow-[0_0_24px_rgba(255,157,28,0.30)] hover:-translate-y-[3px] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D1C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070707]"
            >
              <span>Download Resume</span>
              <span className="transition-transform duration-200 group-hover:translate-y-1">
                ↓
              </span>
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* 10. Bottom Bouncing "SCROLL ↓" Indicator positioned cleanly at the end of Hero */}
      <div className="relative z-20 flex flex-col items-center gap-1.5 select-none pointer-events-none opacity-60 mt-auto pt-4 sm:pt-6">
        <span className="font-mono text-[10px] tracking-widest text-[#9A948A] uppercase">
          SCROLL ↓
        </span>
        <ArrowDown className="w-4 h-4 text-[#FF9D1C] animate-bounce" />
      </div>

    </section>
  );
}
