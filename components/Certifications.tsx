'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Layout, BrainCircuit } from 'lucide-react';

const certs = [
  {
    id: 1,
    title: 'Fundamentals of Encryption & Quantum-Safe Techniques',
    issuer: 'IBM SkillsBuild',
    logo: <Shield className="w-8 h-8 text-accent-cyan" />,
    glowClass: 'shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.12)] border-accent-cyan/20 hover:border-accent-cyan/40',
  },
  {
    id: 2,
    title: 'Full Stack Development (MERN)',
    issuer: 'Novitech',
    logo: <Layout className="w-8 h-8 text-accent-mid" />,
    glowClass: 'shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.12)] border-accent-mid/20 hover:border-accent-mid/40',
  },
  {
    id: 3,
    title: 'OCI Generative AI Professional',
    issuer: 'Oracle Cloud Infrastructure',
    logo: <BrainCircuit className="w-8 h-8 text-accent-purple" />,
    glowClass: 'shadow-[0_0_15px_rgba(var(--accent-purple-rgb),0.12)] border-accent-purple/20 hover:border-accent-purple/40',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden bg-bg-secondary/15">
      {/* Subtle top section divider */}
      <div className="max-w-6xl mx-auto mb-14 sm:mb-18">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            CERTIFICATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            What I&apos;ve been certified in
          </h2>
        </div>

        {/* Certifications Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {certs.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className={`glass-card p-6 md:p-8 flex flex-col justify-between items-start text-left relative ${cert.glowClass}`}
            >
              {/* Certified Badge */}
              <span className="absolute top-4 right-4 bg-accent-cyan/8 border border-accent-cyan/25 text-accent-cyan font-mono text-[9px] px-2 py-0.5 rounded">
                ✓ Certified
              </span>

              {/* Logo Area */}
              <div className="mb-6 bg-bg-primary/65 p-3 rounded-xl border border-accent-cyan/5">
                {cert.logo}
              </div>

              {/* Title & Issuer */}
              <div className="space-y-2 mt-4">
                <h3 className="text-base sm:text-lg font-bold font-display text-text-primary leading-snug group-hover:text-accent-cyan transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs text-text-secondary tracking-wider">
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
