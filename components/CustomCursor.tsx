'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';

export default function CustomCursor() {
  const { themeMode } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [colors, setColors] = useState({ primary: '#FF9F1C', secondary: '#E76F51' });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable on reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Detect touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 8);
      cursorY.set(e.clientY - 8);

      const root = document.documentElement;
      root.style.setProperty('--mouse-x', `${e.clientX}px`);
      root.style.setProperty('--mouse-y', `${e.clientY}px`);
      
      if (!root.classList.contains('mouse-active')) {
        root.classList.add('mouse-active');
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const handleThemeChange = (e: any) => {
      if (e.detail && e.detail.accentCyan && e.detail.accentPurple) {
        setColors({
          primary: e.detail.accentCyan,
          secondary: e.detail.accentPurple,
        });
      }
    };
    window.addEventListener('themeChange', handleThemeChange as EventListener);
    return () => window.removeEventListener('themeChange', handleThemeChange as EventListener);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        mixBlendMode: themeMode === 'dark' ? 'screen' : 'difference',
      }}
      className="fixed top-0 left-0 w-4 h-4 bg-accent-cyan rounded-full pointer-events-none z-50 shadow-[0_0_12px_var(--accent-cyan)]"
      animate={{
        scale: isHovered ? 2.2 : 1,
        backgroundColor: isHovered ? colors.secondary : colors.primary,
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
    />
  );
}
