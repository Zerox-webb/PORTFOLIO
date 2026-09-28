'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, ArrowDownToLine, Sun, Moon } from 'lucide-react';
import Magnetic from '@/components/Magnetic';
import { useTheme } from '@/components/ThemeProvider';

const navLinks = [
  
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { themeMode, toggleThemeMode } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollYProgress } = useScroll();

  const dispatchGlowEvent = (glowing: boolean) => {
    const event = new CustomEvent('heroButtonHover', { detail: { glowing } });
    window.dispatchEvent(event);
  };

  // Throttled scroll listener toggling boolean state at 50px
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section highlight using IntersectionObserver
  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href));
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          setActiveSection(id || '');
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (href === '#hero' || href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent-cyan via-accent-mid to-accent-purple origin-left z-50 pointer-events-none"
      />

      {/* Floating Glassmorphic Pill Header */}
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 sm:top-6 inset-x-0 z-40 flex justify-center pointer-events-none px-4 sm:px-6 lg:px-8 xl:px-10"
      >
        <div
          className={`pointer-events-auto relative w-full max-w-6xl xl:max-w-7xl rounded-2xl transition-all duration-300 ease-out flex items-center justify-between backdrop-blur-xl border border-accent-cyan/35 dark:border-accent-cyan/30 ${
            scrolled
              ? 'py-2 px-5 sm:px-8 lg:px-10 bg-bg-card/90 shadow-2xl'
              : 'py-2.5 sm:py-3.5 px-6 sm:px-9 lg:px-11 bg-bg-card/75 shadow-xl'
          }`}
          style={{
            boxShadow: scrolled
              ? '0 0 35px 2px rgba(var(--accent-cyan-rgb), 0.32), 0 0 15px 0px rgba(var(--accent-cyan-rgb), 0.22), inset 0 1px 0 0 rgba(var(--accent-cyan-rgb), 0.45), 0 16px 36px -10px rgba(0, 0, 0, 0.4)'
              : '0 0 45px 3px rgba(var(--accent-cyan-rgb), 0.28), 0 0 20px 0px rgba(var(--accent-cyan-rgb), 0.18), inset 0 1px 0 0 rgba(var(--accent-cyan-rgb), 0.35), 0 12px 30px -10px rgba(0, 0, 0, 0.25)',
          }}
        >
          {/* Overall Ambient Glow Aura */}
          <div
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-accent-cyan/35 via-accent-mid/20 to-accent-purple/35 blur-xl opacity-75 dark:opacity-85 pointer-events-none -z-10 transition-opacity duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-[1px] rounded-2xl bg-accent-cyan/25 blur-md opacity-90 pointer-events-none -z-10 transition-opacity duration-300"
          />

          {/* ZONE 1: Logo / Wordmark */}
          <div className="flex items-center">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="group flex items-center gap-1.5 font-mono text-xs sm:text-sm tracking-widest uppercase select-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-lg py-1 px-1.5"
              aria-label="Karan Kumar Motton - Home"
            >
              <span className="text-accent-cyan transition-colors duration-200 group-hover:text-accent-cyan font-bold">&lt;</span>
              <span className="font-bold text-text-primary tracking-widest transition-colors duration-200 group-hover:text-accent-cyan">
                KARAN.KM
              </span>
              <span className="text-accent-cyan transition-colors duration-200 group-hover:text-accent-cyan font-bold">/&gt;</span>
            </a>
          </div>

          {/* ZONE 2: Center Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center space-x-2 xl:space-x-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-xl ${
                    isActive
                      ? 'text-accent-cyan font-semibold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-accent-cyan/5'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 shadow-[inset_0_1px_0_0_rgba(var(--accent-cyan-rgb),0.2),0_0_12px_rgba(var(--accent-cyan-rgb),0.1)] -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ZONE 3: Theme Toggle & Resume CTA */}
          <div className="hidden lg:flex items-center gap-3.5">
            {/* Theme Toggle Button */}
            <Magnetic>
              <button
                onClick={toggleThemeMode}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-bg-secondary/70 border border-[var(--border-glow)] text-text-secondary hover:text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/30 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary shadow-[inset_0_1px_0_0_rgba(var(--accent-cyan-rgb),0.08)]"
                aria-label="Toggle Theme Mode"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={themeMode}
                    initial={{ y: -6, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 6, opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.18 }}
                  >
                    {themeMode === 'dark' ? (
                      <Sun className="w-4 h-4 text-accent-cyan" />
                    ) : (
                      <Moon className="w-4 h-4 text-accent-purple" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </Magnetic>

            {/* Resume Link CTA Pill */}
            <Magnetic>
              <a
                href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
                download
                onMouseEnter={() => dispatchGlowEvent(true)}
                onMouseLeave={() => dispatchGlowEvent(false)}
                className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold text-accent-cyan hover:text-text-primary bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 hover:border-accent-cyan/50 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-[inset_0_1px_0_0_rgba(var(--accent-cyan-rgb),0.25),0_0_12px_rgba(var(--accent-cyan-rgb),0.1)] hover:shadow-[0_0_18px_rgba(var(--accent-cyan-rgb),0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                aria-label="Download Resume"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--accent-cyan)] group-hover:scale-125 transition-transform duration-200" />
                <span>Resume</span>
                <ArrowDownToLine className="w-3.5 h-3.5 text-accent-cyan/80 group-hover:text-accent-cyan transition-colors duration-150" />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Right Controls: Theme + Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleThemeMode}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-bg-secondary/70 border border-[var(--border-glow)] text-text-secondary hover:text-accent-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80"
              aria-label="Toggle Theme Mode"
            >
              {themeMode === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-accent-cyan" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-accent-purple" />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-xl bg-bg-secondary/70 border border-[var(--border-glow)] text-text-primary hover:text-accent-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5 text-accent-cyan" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Floating Glass Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 sm:top-24 z-30 lg:hidden max-w-lg mx-auto rounded-2xl bg-bg-card/95 backdrop-blur-2xl border border-accent-cyan/30 shadow-2xl p-6 flex flex-col items-center gap-5"
            style={{
              boxShadow: '0 0 35px 2px rgba(var(--accent-cyan-rgb), 0.25), inset 0 1px 0 0 rgba(var(--accent-cyan-rgb), 0.3), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
            }}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col items-center space-y-2 w-full">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`w-full text-center py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'text-accent-cyan bg-accent-cyan/15 border border-accent-cyan/30 font-semibold shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.12)]'
                        : 'text-text-secondary hover:text-text-primary hover:bg-accent-cyan/5'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="w-full pt-3 border-t border-[var(--border-glow)] flex flex-col gap-3">
              <a
                href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
                download
                onMouseEnter={() => dispatchGlowEvent(true)}
                onMouseLeave={() => dispatchGlowEvent(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-mono text-sm font-semibold text-accent-cyan bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/30 transition-all shadow-[inset_0_1px_0_0_rgba(var(--accent-cyan-rgb),0.2)]"
              >
                <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_6px_var(--accent-cyan)]" />
                <span>Download Resume</span>
                <ArrowDownToLine className="w-4 h-4 text-accent-cyan" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
