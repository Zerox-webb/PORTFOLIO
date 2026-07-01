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

  // Handle scroll class change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section highlight using IntersectionObserver
  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href));
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section is in the middle of viewport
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
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent-cyan to-accent-purple origin-left z-50 pointer-events-none"
      />
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-4 bg-bg-primary/85 backdrop-blur-[20px] border-b border-accent-cyan/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-mono text-xl font-bold text-accent-cyan tracking-wider select-none">
            &lt; KARAN KUMAR MOTTON &gt;
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium transition-colors duration-300 font-sans tracking-wide ${
                    isActive ? 'text-accent-cyan' : 'text-text-secondary hover:text-accent-cyan'
                  }`}
                >
                  {link.name}
                  {/* Sliding Underline hover effect */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-cyan transform transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Theme & Download Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <Magnetic>
              <button
                onClick={toggleThemeMode}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-accent-cyan/20 text-accent-cyan hover:border-accent-cyan/50 hover:bg-accent-cyan/5 shadow-[0_0_10px_rgba(var(--accent-cyan-rgb),0.05)] transition-all duration-300 focus:outline-none"
                aria-label="Toggle Theme Mode"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={themeMode}
                    initial={{ y: -10, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 10, opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.2 }}
                  >
                    {themeMode === 'dark' ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </Magnetic>

            {/* Download Resume Button */}
            <Magnetic>
              <a
                href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
                download
                onMouseEnter={() => dispatchGlowEvent(true)}
                onMouseLeave={() => dispatchGlowEvent(false)}
                className="shimmer-btn flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-medium text-accent-cyan border border-accent-cyan hover:bg-accent-cyan/5 shadow-[0_0_15px_rgba(255,159,28,0.1)] hover:shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.3)] transition-all duration-300"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
                Download Resume
              </a>
            </Magnetic>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-accent-cyan transition-colors duration-300 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 md:hidden flex flex-col justify-center items-center bg-bg-primary/98 backdrop-blur-md px-6 pt-20"
          >
            <nav className="flex flex-col items-center space-y-6 mb-8 w-full">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-xl font-medium tracking-wider transition-colors ${
                    activeSection === link.href.substring(1) ? 'text-accent-cyan' : 'text-text-secondary hover:text-accent-cyan'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: navLinks.length * 0.1 }}
              className="w-full max-w-xs flex flex-col gap-4"
            >
              <button
                onClick={toggleThemeMode}
                className="flex items-center justify-center gap-3 w-full py-3.5 rounded-full font-mono text-sm text-center text-accent-cyan border border-accent-cyan/20 hover:bg-accent-cyan/5 transition-all duration-300 focus:outline-none"
              >
                {themeMode === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              <a
                href="/assets/resume/Karan_Kumar_Motton_Resume.pdf"
                download
                onMouseEnter={() => dispatchGlowEvent(true)}
                onMouseLeave={() => dispatchGlowEvent(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-mono text-sm text-center text-accent-cyan border border-accent-cyan hover:bg-accent-cyan/5 shadow-[0_0_15px_rgba(255,159,28,0.15)]"
              >
                <ArrowDownToLine className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
