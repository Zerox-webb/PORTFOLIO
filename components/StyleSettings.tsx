'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, X, Check } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

const themes = [
  {
    name: 'Sunset Glow',
    id: 'sunset',
    primaryColor: '#FF9F1C',
    secondaryColor: '#E76F51',
    dark: {
      bgPrimary: '#0F0E0D',
      bgSecondary: '#171513',
      bgCard: '#201D1A',
      accentCyan: '#FF9F1C',
      accentCyanRgb: '255, 159, 28',
      accentPurple: '#E76F51',
      accentPurpleRgb: '231, 111, 81',
      accentMid: '#F4A261',
      textPrimary: '#FDFaf7',
      textSecondary: '#BFAEA4',
      textMuted: '#6B5B52',
      borderGlow: 'rgba(255, 159, 28, 0.12)',
      glassBg: 'rgba(32, 29, 26, 0.6)',
    },
    light: {
      bgPrimary: '#FCFAF7',
      bgSecondary: '#F5EFEB',
      bgCard: '#EBE3DE',
      accentCyan: '#E67E00',
      accentCyanRgb: '230, 126, 0',
      accentPurple: '#D95336',
      accentPurpleRgb: '217, 83, 54',
      accentMid: '#E68A45',
      textPrimary: '#1C1816',
      textSecondary: '#5C4E46',
      textMuted: '#9E8C83',
      borderGlow: 'rgba(230, 126, 0, 0.08)',
      glassBg: 'rgba(245, 239, 235, 0.75)',
    },
  },
  {
    name: 'Matrix Emerald',
    id: 'matrix',
    primaryColor: '#10B981',
    secondaryColor: '#059669',
    dark: {
      bgPrimary: '#060B08',
      bgSecondary: '#0D1611',
      bgCard: '#15241C',
      accentCyan: '#10B981',
      accentCyanRgb: '16, 185, 129',
      accentPurple: '#059669',
      accentPurpleRgb: '5, 150, 105',
      accentMid: '#34D399',
      textPrimary: '#ECFDF5',
      textSecondary: '#86A795',
      textMuted: '#435E50',
      borderGlow: 'rgba(16, 185, 129, 0.12)',
      glassBg: 'rgba(21, 36, 28, 0.6)',
    },
    light: {
      bgPrimary: '#F6F9F7',
      bgSecondary: '#EBEFECE',
      bgCard: '#DDE5E0',
      accentCyan: '#059669',
      accentCyanRgb: '5, 150, 105',
      accentPurple: '#047857',
      accentPurpleRgb: '4, 120, 87',
      accentMid: '#10B981',
      textPrimary: '#06160E',
      textSecondary: '#3D5449',
      textMuted: '#7B968A',
      borderGlow: 'rgba(5, 150, 105, 0.08)',
      glassBg: 'rgba(235, 239, 236, 0.75)',
    },
  },
  {
    name: 'Minimal Crimson',
    id: 'crimson',
    primaryColor: '#EF4444',
    secondaryColor: '#991B1B',
    dark: {
      bgPrimary: '#0A0A0A',
      bgSecondary: '#121212',
      bgCard: '#1A1A1A',
      accentCyan: '#EF4444',
      accentCyanRgb: '239, 68, 68',
      accentPurple: '#991B1B',
      accentPurpleRgb: '153, 27, 27',
      accentMid: '#F87171',
      textPrimary: '#FAFAFA',
      textSecondary: '#A3A3A3',
      textMuted: '#525252',
      borderGlow: 'rgba(239, 68, 68, 0.12)',
      glassBg: 'rgba(26, 26, 26, 0.6)',
    },
    light: {
      bgPrimary: '#FAFAFA',
      bgSecondary: '#F4F4F4',
      bgCard: '#E5E5E5',
      accentCyan: '#DC2626',
      accentCyanRgb: '220, 38, 38',
      accentPurple: '#991B1B',
      accentPurpleRgb: '153, 27, 27',
      accentMid: '#EF4444',
      textPrimary: '#0A0A0A',
      textSecondary: '#404040',
      textMuted: '#737373',
      borderGlow: 'rgba(220, 38, 38, 0.08)',
      glassBg: 'rgba(244, 244, 244, 0.75)',
    },
  },
];

const patterns = [
  { name: 'Grid', id: 'bg-pattern-grid' },
  { name: 'Dots', id: 'bg-pattern-dots' },
  { name: 'Lines', id: 'bg-pattern-lines' },
  { name: 'Clean', id: 'bg-pattern-none' },
];

export default function StyleSettings() {
  const { themeMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('sunset');
  const [activePattern, setActivePattern] = useState('bg-pattern-grid');

  // Initialize and persist style choices from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('activeTheme');
    if (savedTheme && themes.some((t) => t.id === savedTheme)) {
      setActiveTheme(savedTheme);
    }
    const savedPattern = localStorage.getItem('activePattern');
    if (savedPattern && patterns.some((p) => p.id === savedPattern)) {
      setActivePattern(savedPattern);
      document.body.classList.add(savedPattern);
    } else {
      document.body.classList.add('bg-pattern-grid');
    }
  }, []);

  // Sync theme variables dynamically on activeTheme or themeMode changes
  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = themes.find((t) => t.id === activeTheme) || themes[0];
    const colors = themeMode === 'dark' ? currentTheme.dark : currentTheme.light;

    // Apply color values to root element styling
    Object.entries(colors).forEach(([key, value]) => {
      const cssKey = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      root.style.setProperty(cssKey, value);
    });

    // Fire global event for tsparticles / cursor canvas syncing
    const event = new CustomEvent('themeChange', { detail: colors });
    window.dispatchEvent(event);

    localStorage.setItem('activeTheme', activeTheme);
  }, [activeTheme, themeMode]);

  const changePattern = (patternId: string) => {
    setActivePattern(patternId);
    localStorage.setItem('activePattern', patternId);
    
    // Remove all pattern classes from body
    patterns.forEach((pat) => {
      document.body.classList.remove(pat.id);
    });
    
    // Add active pattern class
    document.body.classList.add(patternId);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-card p-5 mb-4 w-72 flex flex-col gap-4 text-left shadow-2xl relative"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-2.5 border-b border-accent-cyan/15">
              <span className="font-mono text-xs font-bold tracking-widest text-text-primary uppercase">
                Style System
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-secondary hover:text-accent-cyan transition-colors"
                aria-label="Close settings panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Colors */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider block">
                Theme Color
              </span>
              <div className="flex gap-3">
                {themes.map((theme) => {
                  const isActive = activeTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setActiveTheme(theme.id)}
                      style={{
                        background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                      }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center relative shadow-md transition-all duration-300 ${
                        isActive ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-bg-primary' : 'hover:scale-105 opacity-85'
                      }`}
                      title={theme.name}
                      aria-label={`Switch to ${theme.name}`}
                    >
                      {isActive && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Patterns */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider block">
                Grid Overlay
              </span>
              <div className="grid grid-cols-2 gap-2">
                {patterns.map((pat) => {
                  const isActive = activePattern === pat.id;
                  return (
                    <button
                      key={pat.id}
                      onClick={() => changePattern(pat.id)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[10px] text-center border transition-all duration-300 select-none ${
                        isActive
                          ? 'bg-accent-cyan/10 border-accent-cyan text-accent-cyan font-bold shadow-[0_0_8px_rgba(var(--accent-cyan-rgb),0.15)]'
                          : 'bg-bg-primary/50 border-accent-cyan/15 text-text-secondary hover:border-accent-cyan/35'
                      }`}
                    >
                      {pat.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="glass-card w-12 h-12 flex items-center justify-center text-accent-cyan hover:shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.3)] transition-all"
        title="Style Settings"
        aria-label="Toggle Style Settings Panel"
      >
        <Sliders className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
