'use client';

import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#FF9D1C]/15 py-10 sm:py-12 px-4 sm:px-6 lg:px-8 xl:px-10 bg-[#090909] z-10 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9A948A]">
        
        {/* Left: Copyright */}
        <div className="order-2 md:order-1 font-mono">
          &copy; {currentYear} Karan Kumar Motton
        </div>

        {/* Center: Made with tag */}
        <div className="order-1 md:order-2 font-mono text-text-secondary hover:text-accent-cyan transition-colors duration-300">
          &lt; Thank You For Visiting My Profile &gt;
        </div>

        {/* Right: Social Icons */}
        <div className="order-3 flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/karankumarmotton77"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-cyan hover:scale-110 transition-all duration-300 text-text-secondary"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://github.com/Zerox-webb"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-cyan hover:scale-110 transition-all duration-300 text-text-secondary"
            aria-label="GitHub"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href="mailto:talkwithkaran77@gmail.com"
            className="hover:text-accent-cyan hover:scale-110 transition-all duration-300 text-text-secondary"
            aria-label="Email"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
