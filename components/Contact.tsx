'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccess(false);

    const istTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium',
    }) + ' IST';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch (parseErr) {
        data = {};
      }

      if (res.ok && data.success) {
        setSuccess(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSuccess(false), 8000);
      } else {
        // Fallback: direct browser fetch to FormSubmit gateway with IST timestamp
        const directRes = await fetch('https://formsubmit.co/ajax/talkwithkaran77@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            message: formState.message,
            "Submitted At (IST)": istTimestamp,
            _subject: `Portfolio Contact: Message from ${formState.name} (${istTimestamp})`,
            _captcha: 'false',
          }),
        });

        if (directRes.ok) {
          setSuccess(true);
          setFormState({ name: '', email: '', message: '' });
          setTimeout(() => setSuccess(false), 8000);
        } else {
          setErrorMessage(data.error || 'Failed to send message. Please try again.');
        }
      }
    } catch (err) {
      try {
        const directRes = await fetch('https://formsubmit.co/ajax/talkwithkaran77@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            message: formState.message,
            "Submitted At (IST)": istTimestamp,
            _subject: `Portfolio Contact: Message from ${formState.name} (${istTimestamp})`,
            _captcha: 'false',
          }),
        });

        if (directRes.ok) {
          setSuccess(true);
          setFormState({ name: '', email: '', message: '' });
          setTimeout(() => setSuccess(false), 8000);
        } else {
          setErrorMessage('Network error. Please email talkwithkaran77@gmail.com directly.');
        }
      } catch (fallbackErr) {
        setErrorMessage('Network error. Please try sending directly to talkwithkaran77@gmail.com.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
      {/* Subtle top section divider */}
      <div className="max-w-5xl mx-auto mb-16 sm:mb-20">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/25 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            CONTACT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            Let&apos;s build something together
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            I&apos;m actively looking for roles in <span className="text-accent-cyan font-semibold">Generative AI</span>, <span className="text-accent-purple font-semibold">Data Science</span>, and <span className="text-accent-cyan font-semibold">Data Analytics</span>. Whether you have an opportunity, a project, or just want to talk tech — my inbox is open.
          </p>
        </div>

        {/* Contact Glass Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="glass-card overflow-hidden p-6 md:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch"
        >
          
          {/* Left Column: Details & Socials */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8 text-left">
            <div className="space-y-6">
              <h3 className="text-lg md:text-xl font-bold font-display text-text-primary">
                Contact Details
              </h3>

              {/* Details List */}
              <div className="space-y-4">
                <a
                  href="mailto:talkwithkaran77@gmail.com"
                  className="flex items-center gap-3.5 group text-text-secondary hover:text-accent-cyan transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-bg-primary/60 border border-accent-cyan/15 text-accent-cyan group-hover:border-accent-cyan/40 group-hover:shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.2)] transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-mono truncate text-text-primary group-hover:text-accent-cyan transition-colors">
                    talkwithkaran77@gmail.com
                  </span>
                </a>
                <a
                  href="tel:+917719669033"
                  className="flex items-center gap-3.5 group text-text-secondary hover:text-accent-cyan transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-bg-primary/60 border border-accent-cyan/15 text-accent-cyan group-hover:border-accent-cyan/40 group-hover:shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.2)] transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-mono text-text-primary group-hover:text-accent-cyan transition-colors">
                    +91 7719669033
                  </span>
                </a>
                <div className="flex items-center gap-3.5 text-text-secondary">
                  <div className="p-2.5 rounded-lg bg-bg-primary/60 border border-accent-cyan/15 text-accent-cyan">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-mono text-text-primary">
                    Hoshiarpur, Punjab, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="space-y-4 pt-6 border-t border-accent-cyan/10">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted">
                Social Connect
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/karankumarmotton77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-3 rounded-xl bg-bg-primary/50 border border-accent-cyan/10 text-text-secondary hover:text-accent-cyan hover:scale-110 hover:border-accent-cyan/30 transition-all duration-300 shadow-md"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/Zerox-webb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-3 rounded-xl bg-bg-primary/50 border border-accent-cyan/10 text-text-secondary hover:text-accent-cyan hover:scale-110 hover:border-accent-cyan/30 transition-all duration-300 shadow-md"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="md:col-span-7 flex flex-col justify-center text-left">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <div className="space-y-1.5 group">
                <label htmlFor="name" className="font-mono text-xs font-bold text-black dark:text-zinc-200 group-focus-within:text-accent-cyan group-hover:text-accent-cyan tracking-wide transition-colors">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleInputChange}
                  className="w-full bg-bg-card/80 border border-accent-cyan/25 focus:border-accent-cyan rounded-lg px-4 py-3 text-sm font-medium text-text-primary placeholder:text-text-muted outline-none transition-all duration-300 focus:shadow-[0_0_14px_rgba(var(--accent-cyan-rgb),0.3)] focus:bg-bg-card"
                  placeholder="Full Name"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5 group">
                <label htmlFor="email" className="font-mono text-xs font-bold text-black dark:text-zinc-200 group-focus-within:text-accent-cyan group-hover:text-accent-cyan tracking-wide transition-colors">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleInputChange}
                  className="w-full bg-bg-card/80 border border-accent-cyan/25 focus:border-accent-cyan rounded-lg px-4 py-3 text-sm font-medium text-text-primary placeholder:text-text-muted outline-none transition-all duration-300 focus:shadow-[0_0_14px_rgba(var(--accent-cyan-rgb),0.3)] focus:bg-bg-card"
                  placeholder="Your Email address"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5 group">
                <label htmlFor="message" className="font-mono text-xs font-bold text-black dark:text-zinc-200 group-focus-within:text-accent-cyan group-hover:text-accent-cyan tracking-wide transition-colors">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full bg-bg-card/80 border border-accent-cyan/25 focus:border-accent-cyan rounded-lg px-4 py-3 text-sm font-medium text-text-primary placeholder:text-text-muted outline-none transition-all duration-300 focus:shadow-[0_0_14px_rgba(var(--accent-cyan-rgb),0.3)] focus:bg-bg-card resize-none"
                  placeholder="How can I help you?"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="shimmer-btn w-full py-3.5 rounded-lg font-mono text-sm font-semibold text-white bg-gradient-to-r from-accent-cyan to-accent-purple hover:shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.3)] transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {/* Success Message Banner */}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan rounded-lg font-mono text-xs text-center flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Message sent successfully! Check your inbox for confirmation.</span>
                </motion.div>
              )}

              {/* Error Message Banner */}
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 bg-accent-purple/10 border border-accent-purple/30 text-accent-purple rounded-lg font-mono text-xs text-center flex items-center justify-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}
            </form>
          </div>

        </motion.div>
      </div>

      {/* 3D Perspective Grid */}
      <div className="perspective-grid-container">
        <div className="perspective-grid" />
      </div>
    </section>
  );
}
