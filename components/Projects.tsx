'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const featuredProject = {
  badge: '🔬 FEATURED PROJECT',
  title: 'NEURIXA AI',
  subtitle: 'LLM-Augmented Drug Interaction & Adverse Effects Prediction System',
  period: 'Jan 2026 – May 2026',
  description: 'A production-grade Generative AI application that combines a RAG pipeline, OCR-based prescription reader, and ML-powered drug interaction predictor. Built with FastAPI (backend), Next.js 14 (frontend), LangChain + Ollama (Llama 3) for context-aware medical AI responses, and EasyOCR + OpenCV for extracting data from prescription images and medicine labels.',
  highlights: [
    'RAG pipeline using LangChain + Ollama (Llama 3) on Kaggle medical datasets',
    'OCR pipeline with EasyOCR + OpenCV for real-time prescription parsing',
    'Full-stack: FastAPI backend · Next.js 14 frontend · MongoDB data layer',
  ],
  tags: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'LangChain', 'Ollama (Llama 3)', 'MongoDB', 'Scikit-learn', 'OpenCV', 'EasyOCR', 'Tailwind CSS'],
  github: 'https://github.com/Zerox-webb',
};

const smallProjects = [
  {
    icon: '🚢',
    title: 'Titanic Survival Prediction',
    period: 'Jan 2026 – Apr 2026',
    description: 'Built and evaluated classification models achieving 85%+ prediction accuracy. Performed EDA, missing value handling, and feature engineering on real-world Kaggle data.',
    tags: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Scikit-learn'],
    github: 'https://github.com/Zerox-webb',
  },
  {
    icon: '🌍',
    title: 'Countries by Population Analysis',
    period: 'Jan 2026 – Apr 2026',
    description: 'Cleaned and analyzed global population datasets. Generated interactive visualizations and actionable insights through statistical analysis.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/Zerox-webb',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
      {/* Subtle top section divider */}
      <div className="max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-left mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            Things I&apos;ve built
          </h2>
        </div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative glass-card overflow-hidden w-full mb-12 p-6 md:p-10 flex flex-col justify-between hover:translate-y-[-4px] group border-l-transparent before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-accent-cyan before:to-accent-purple"
        >
          {/* Top Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="inline-block text-[10px] font-mono tracking-widest bg-gradient-to-r from-accent-cyan to-accent-purple text-white px-3 py-1 rounded-full font-bold mb-2.5">
                {featuredProject.badge}
              </span>
              <h3 className="text-2xl md:text-3.5xl font-bold font-display text-text-primary group-hover:text-accent-cyan transition-colors duration-300">
                {featuredProject.title}
              </h3>
              <p className="text-sm font-mono text-text-secondary mt-1.5">
                {featuredProject.subtitle}
              </p>
            </div>
            <span className="font-mono text-xs text-text-muted self-start md:self-center shrink-0 bg-bg-primary/40 px-3 py-1 rounded border border-accent-cyan/5">
              {featuredProject.period}
            </span>
          </div>

          {/* Description */}
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6 text-left">
            {featuredProject.description}
          </p>

          {/* Highlights */}
          <div className="space-y-2.5 mb-8 text-left">
            {featuredProject.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-2 shrink-0 animate-pulse" />
                <p className="text-sm text-text-secondary leading-relaxed">{highlight}</p>
              </div>
            ))}
          </div>

          {/* Tech stack chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {featuredProject.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-bg-secondary text-text-secondary border border-accent-cyan/5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* GitHub Link */}
          <div className="text-left">
            <a
              href={featuredProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs text-accent-cyan border border-accent-cyan hover:bg-accent-cyan/5 hover:shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.25)] transition-all duration-300"
            >
              <Github className="w-3.5 h-3.5" />
              View on GitHub
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Small Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {smallProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className="glass-card p-6 md:p-8 flex flex-col justify-between hover:border-accent-cyan/35 transition-all duration-300"
            >
              <div className="text-left">
                {/* Header */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl select-none" role="img" aria-label="project-icon">
                      {project.icon}
                    </span>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold font-display text-text-primary hover:text-accent-cyan transition-colors duration-200">
                        {project.title}
                      </h4>
                      <span className="font-mono text-[10px] text-text-muted">{project.period}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] px-2 py-0.5 rounded bg-bg-primary text-text-secondary border border-accent-cyan/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <div className="text-left">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-cyan hover:underline"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* 3D Perspective Grid */}
      <div className="perspective-grid-container">
        <div className="perspective-grid" />
      </div>
    </section>
  );
}
