'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, User, Bot } from 'lucide-react';

const responses: { [key: string]: string } = {
  skills: "Karan specializes in Python, Machine Learning (Scikit-learn, TensorFlow), and Generative AI (LangChain, Hugging Face, Ollama, Llama 3). He also works with FastAPI, MongoDB, Next.js, and TypeScript.",
  projects: "Karan's featured project is NEURIXA AI, an LLM-augmented drug interaction prediction system built with FastAPI, Next.js 14, LangChain, Ollama (Llama 3), EasyOCR, and OpenCV. He has also built Titanic Survival classifiers and Population data analysis models.",
  education: "Karan is a B.Tech IT Graduate (2022-2026) from Rayat Bahra Institute of Engineering And Nano-Technology, Hoshiarpur, Punjab, with an academic standing of 7.9/10 CGPA.",
  experience: "Karan's experience includes:\n• AI & Data Science Intern @ Coder Roots: Built ML models, dashboards (Power BI, Tableau), and LLM/RAG applications with LangChain & FastAPI.\n• Management Trainee @ Mozohunt: Coordinated operations and built Python-based reporting automation, reducing reporting time by 25%.",
  contact: "You can get in touch with Karan at:\n📧 talkwithkaran77@gmail.com\n📱 +91 7719669033\n🔗 linkedin.com/in/karankumarmotton77",
};

const getBotResponse = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes('skill') || q.includes('tech') || q.includes('tool') || q.includes('language') || q.includes('toolkit')) {
    return responses.skills;
  }
  if (q.includes('project') || q.includes('build') || q.includes('neurixa') || q.includes('titanic') || q.includes('countries')) {
    return responses.projects;
  }
  if (q.includes('education') || q.includes('college') || q.includes('school') || q.includes('cgpa') || q.includes('degree') || q.includes('study')) {
    return responses.education;
  }
  if (q.includes('experience') || q.includes('work') || q.includes('mozohunt') || q.includes('trainee') || q.includes('job')) {
    return responses.experience;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('number') || q.includes('linkedin') || q.includes('reach')) {
    return responses.contact;
  }
  return "I am Karan's RAG Assistant! Ask me about his 'skills', 'projects', 'education', 'experience', or 'contact details' and I will retrieve the context.";
};

interface Message {
  sender: 'user' | 'bot';
  text: string;
  isStreaming?: boolean;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: "Hello! I am Karan's AI assistant. Ask me anything about his technical background, projects, or experience!" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMessage: Message = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Trigger typing response
    setTimeout(() => {
      const fullResponse = getBotResponse(textToSend);
      
      // Setup streaming state
      const botMessageId = messages.length + 1;
      setMessages((prev) => [...prev, { sender: 'bot', text: '', isStreaming: true }]);

      let currentText = '';
      let index = 0;
      
      // Stream characters representing model generation
      const streamInterval = setInterval(() => {
        if (index < fullResponse.length) {
          currentText += fullResponse[index];
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { sender: 'bot', text: currentText, isStreaming: true };
            return next;
          });
          index++;
        } else {
          clearInterval(streamInterval);
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { sender: 'bot', text: fullResponse, isStreaming: false };
            return next;
          });
        }
      }, 12);
    }, 400);
  };

  const handleQuickClick = (type: string) => {
    handleSend(`Retrieve information on: ${type}`);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="glass-card w-80 sm:w-96 h-[450px] mb-4 flex flex-col justify-between overflow-hidden shadow-2xl relative"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-4.5 py-3 border-b border-accent-cyan/15 bg-bg-secondary/40 select-none">
              <div className="flex items-center gap-2 text-accent-cyan">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-primary">
                  Resume RAG Bot
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-secondary hover:text-accent-cyan transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg, idx) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    {isBot && (
                      <div className="w-7 h-7 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center shrink-0">
                        <Bot className="w-3.5 h-3.5 text-accent-cyan" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line text-left shadow-sm ${
                        isBot
                          ? 'bg-bg-secondary/80 border border-accent-cyan/5 text-text-secondary rounded-tl-sm'
                          : 'bg-gradient-to-r from-accent-cyan to-accent-purple text-white rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                      {msg.isStreaming && (
                        <span className="inline-block w-1.5 h-3 bg-accent-cyan ml-1 animate-pulse" />
                      )}
                    </div>
                    {!isBot && (
                      <div className="w-7 h-7 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center shrink-0">
                        <User className="w-3.5 h-3.5 text-accent-purple" />
                      </div>
                    )}
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick buttons */}
            <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-accent-cyan/5 bg-bg-primary/20 select-none">
              <button
                onClick={() => handleQuickClick('skills')}
                className="px-2.5 py-1 rounded-full bg-bg-primary/65 border border-accent-cyan/15 text-[10px] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
              >
                Skills 🛠️
              </button>
              <button
                onClick={() => handleQuickClick('projects')}
                className="px-2.5 py-1 rounded-full bg-bg-primary/65 border border-accent-cyan/15 text-[10px] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
              >
                Projects 🔬
              </button>
              <button
                onClick={() => handleQuickClick('experience')}
                className="px-2.5 py-1 rounded-full bg-bg-primary/65 border border-accent-cyan/15 text-[10px] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
              >
                Experience 💼
              </button>
              <button
                onClick={() => handleQuickClick('contact')}
                className="px-2.5 py-1 rounded-full bg-bg-primary/65 border border-accent-cyan/15 text-[10px] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/35 transition-all"
              >
                Contact 📧
              </button>
            </div>

            {/* Message Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-accent-cyan/10 bg-bg-secondary/40 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects..."
                className="flex-1 bg-bg-primary/50 border border-accent-cyan/15 focus:border-accent-cyan rounded-lg px-3 py-2 text-xs text-text-primary placeholder-text-muted outline-none transition-all focus:shadow-[0_0_8px_rgba(var(--accent-cyan-rgb),0.1)]"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white hover:shadow-[0_0_10px_rgba(var(--accent-cyan-rgb),0.25)] transition-all shrink-0"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Float Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="glass-card w-12 h-12 flex items-center justify-center text-accent-cyan hover:shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.3)] transition-all"
        title="Ask Karan's AI Assistant"
        aria-label="Toggle AI assistant chat panel"
      >
        <MessageSquare className="w-5 h-5 animate-pulse" />
      </motion.button>
    </div>
  );
}
