'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Sparkles, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages & Tools',
    icon: <Code2 className="w-6 h-6 text-accent-cyan" />,
    skills: ['Python', 'SQL', 'GitHub', 'FastAPI', 'Streamlit', 'Jupyter Notebook', 'Matplotlib'],
  },
  {
    title: 'AI / ML',
    icon: <Brain className="w-6 h-6 text-accent-purple" />,
    skills: [
      'Machine Learning', 'Deep Learning', 'NLP', 'Feature Engineering', 'EDA',
      'K-Means Clustering', 'KNN', 'Logistic Regression', 'Scikit-learn', 'TensorFlow',
      'Hyperparameter Tuning', 'GridSearchCV', 'Cross-Validation', 'Model Evaluation'
    ],
  },
  {
    title: 'Generative AI',
    icon: <Sparkles className="w-6 h-6 text-accent-cyan" />,
    skills: [
      'LangChain', 'Hugging Face', 'Ollama', 'OpenAI API',
      'RAG (Retrieval-Augmented Generation)', 'Prompt Engineering',
      'Vector Databases', 'LLM Integration', 'Llama 3'
    ],
  },
  {
    title: 'Data & Platforms',
    icon: <Database className="w-6 h-6 text-accent-mid" />,
    skills: [
      'Pandas', 'NumPy', 'MongoDB', 'Next.js 14', 'TypeScript',
      'EasyOCR', 'OpenCV', 'Google Colab', 'VS Code'
    ],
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden bg-bg-secondary/35">
      {/* Subtle top section divider */}
      <div className="max-w-6xl mx-auto mb-14 sm:mb-18">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF9D1C]/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto font-sans">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
            TECHNICAL SKILLS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-text-primary">
            What I work with
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            My toolkit for building end-to-end AI/ML solutions
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="glass-card p-6 md:p-8 flex flex-col space-y-6 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-bg-primary/50 border border-accent-cyan/10">
                  {category.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-text-primary">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-accent-cyan/8 border border-accent-cyan/20 text-accent-cyan hover:scale-105 hover:bg-accent-cyan/15 hover:border-accent-cyan/30 transition-all duration-200 cursor-default select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
