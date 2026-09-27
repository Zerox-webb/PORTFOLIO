'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, X, Send, Sparkles, User, Bot, RotateCcw, 
  ExternalLink, Download, Mail, Briefcase, GraduationCap, 
  Code2, LineChart, ChevronRight, Zap
} from 'lucide-react';

interface ActionItem {
  label: string;
  action: 'scroll' | 'link' | 'download';
  target: string;
}

interface KnowledgeTopic {
  text: string;
  actions?: ActionItem[];
}

const knowledgeBase: { [key: string]: KnowledgeTopic } = {
  roles: {
    text: "🎯 Karan is actively seeking entry-level and full-time opportunities in:\n\n• Generative AI & RAG Engineering\n• Data Science & Machine Learning\n• Data Analytics & BI Reporting\n\nHe brings hands-on experience in building LLM pipelines, ML classification models, and business automation scripts.",
    actions: [
      { label: "Download Resume", action: "download", target: "/assets/resume/Karan_Kumar_Motton_Resume.pdf" },
      { label: "Contact Karan", action: "scroll", target: "#contact" }
    ]
  },
  genai: {
    text: "⚡ Generative AI & LLM Expertise:\n\n• Built RAG (Retrieval-Augmented Generation) pipelines using LangChain, Ollama & Llama 3.\n• Engineered OCR-to-LLM prescription interpretation workflows with EasyOCR & OpenCV.\n• Experienced in Prompt Engineering, Vector Search, and local LLM deployment with FastAPI.",
    actions: [
      { label: "View NEURIXA Project", action: "scroll", target: "#projects" },
      { label: "See All Skills", action: "scroll", target: "#skills" }
    ]
  },
  datascience: {
    text: "📊 Data Science & Machine Learning:\n\n• Achieved up to 88% model accuracy on real-world datasets.\n• Built ML classifiers (Scikit-learn, TensorFlow, pandas, NumPy).\n• Experienced in data preprocessing, feature engineering, and model validation techniques.",
    actions: [
      { label: "View ML Projects", action: "scroll", target: "#projects" }
    ]
  },
  analytics: {
    text: "📈 Data Analytics & Business Intelligence:\n\n• Skilled in SQL, Power BI, Tableau, and Python (pandas/matplotlib).\n• Built automated reporting pipelines cutting manual turnaround time by 25% during his Mozohunt internship.\n• Proficient in data cleaning, exploratory data analysis (EDA), and executive dashboarding.",
    actions: [
      { label: "View Experience", action: "scroll", target: "#experience" }
    ]
  },
  projects: {
    text: "🔬 Featured Projects:\n\n1. NEURIXA AI: LLM-augmented drug interaction & prescription reader (FastAPI, Next.js 14, LangChain, Llama 3, EasyOCR).\n2. Titanic Survival Classifier: ML prediction model evaluated on Kaggle dataset using Scikit-Learn.\n3. Population Analytics Model: Exploratory Data Analysis & visual dashboard on global demographic trends.",
    actions: [
      { label: "Explore Projects Section", action: "scroll", target: "#projects" }
    ]
  },
  experience: {
    text: "💼 Professional Background:\n\n1. AI & Data Science Intern @ Coder Roots:\n   • Built ML models, interactive dashboards (Power BI/Tableau) & LLM RAG backends.\n\n2. Management Trainee @ Mozohunt:\n   • Automated operational reporting in Python, improving team reporting efficiency by 25%.",
    actions: [
      { label: "View Detailed Timeline", action: "scroll", target: "#experience" }
    ]
  },
  education: {
    text: "🎓 Academic Background:\n\n• B.Tech in Information Technology (2022 - 2026)\n• Institution: Rayat Bahra Institute of Engineering And Nano-Technology, Hoshiarpur, Punjab\n• CGPA: 7.9 / 10\n• Coursework: Data Structures, Machine Learning, DBMS, Python, Software Engineering.",
    actions: [
      { label: "View Education Details", action: "scroll", target: "#education" }
    ]
  },
  languages: {
    text: "🗣️ Language Proficiency:\n\nKaran is fluent in 3 languages:\n• English (Professional / Technical)\n• Hindi (Native / Fluent)\n• Punjabi (Native / Fluent)"
  },
  contact: {
    text: "📧 Reach Out directly:\n\n• Email: talkwithkaran77@gmail.com\n• Phone: +91 7719669033\n• LinkedIn: linkedin.com/in/karankumarmotton77\n• Location: Hoshiarpur, Punjab, India",
    actions: [
      { label: "Open Contact Form", action: "scroll", target: "#contact" },
      { label: "Send Email", action: "link", target: "mailto:talkwithkaran77@gmail.com" },
      { label: "LinkedIn Profile", action: "link", target: "https://linkedin.com/in/karankumarmotton77" }
    ]
  }
};

const classifyQuery = (query: string): KnowledgeTopic => {
  const q = query.toLowerCase();
  
  if (q.includes('role') || q.includes('hire') || q.includes('seeking') || q.includes('opportunity') || q.includes('looking') || q.includes('job') || q.includes('target')) {
    return knowledgeBase.roles;
  }
  if (q.includes('gen ai') || q.includes('llm') || q.includes('rag') || q.includes('langchain') || q.includes('llama') || q.includes('generative')) {
    return knowledgeBase.genai;
  }
  if (q.includes('data science') || q.includes('machine learning') || q.includes('ml') || q.includes('model') || q.includes('accuracy') || q.includes('scikit') || q.includes('tensorflow')) {
    return knowledgeBase.datascience;
  }
  if (q.includes('analytics') || q.includes('power bi') || q.includes('tableau') || q.includes('dashboard') || q.includes('bi') || q.includes('report')) {
    return knowledgeBase.analytics;
  }
  if (q.includes('project') || q.includes('build') || q.includes('neurixa') || q.includes('titanic') || q.includes('population') || q.includes('ocr')) {
    return knowledgeBase.projects;
  }
  if (q.includes('experience') || q.includes('work') || q.includes('coder roots') || q.includes('mozohunt') || q.includes('intern') || q.includes('trainee')) {
    return knowledgeBase.experience;
  }
  if (q.includes('education') || q.includes('college') || q.includes('school') || q.includes('cgpa') || q.includes('degree') || q.includes('study') || q.includes('university') || q.includes('rayat')) {
    return knowledgeBase.education;
  }
  if (q.includes('language') || q.includes('hindi') || q.includes('punjabi') || q.includes('english') || q.includes('speak')) {
    return knowledgeBase.languages;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('number') || q.includes('linkedin') || q.includes('reach') || q.includes('connect')) {
    return knowledgeBase.contact;
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('tool') || q.includes('stack') || q.includes('python')) {
    return {
      text: "🛠️ Technical Toolkit:\n\n• Languages: Python, SQL, C++, HTML/CSS, TypeScript\n• AI/ML & LLMs: Scikit-Learn, TensorFlow, LangChain, Hugging Face, Ollama (Llama 3)\n• Data & BI: pandas, NumPy, Power BI, Tableau, Matplotlib\n• Web & APIs: FastAPI, Next.js, Express, MongoDB\n• Tools: Git, OpenCV, EasyOCR, Jupyter Notebooks",
      actions: [{ label: "View Skills Grid", action: "scroll", target: "#skills" }]
    };
  }

  return {
    text: "🤖 I am Karan's RAG Assistant! I can help you with:\n\n• Target Roles (Gen AI, Data Science, Data Analytics)\n• Generative AI & RAG Projects (NEURIXA)\n• Technical Skills & Toolkit\n• Internships & Experience\n• Education & Languages\n• Direct Contact & Resume\n\nWhat would you like to explore?",
    actions: [
      { label: "Target Roles", action: "scroll", target: "#about" },
      { label: "View Projects", action: "scroll", target: "#projects" }
    ]
  };
};

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp?: string;
  isStreaming?: boolean;
  actions?: ActionItem[];
}

const getISTTime = () => {
  return new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "👋 Hi! I'm Karan's AI Assistant.\n\nAsk me about his skills, projects like NEURIXA AI, experience, or target roles in Gen AI, Data Science & Data Analytics!",
      timestamp: getISTTime(),
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleAction = (item: ActionItem) => {
    if (item.action === 'scroll') {
      const el = document.querySelector(item.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (item.action === 'link') {
      window.open(item.target, '_blank');
    } else if (item.action === 'download') {
      const a = document.createElement('a');
      a.href = item.target;
      a.download = 'Karan_Kumar_Motton_Resume.pdf';
      a.click();
    }
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const sendTime = getISTTime();
    const userMessage: Message = { sender: 'user', text: textToSend, timestamp: sendTime };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      const result = classifyQuery(textToSend);
      
      setMessages((prev) => [...prev, { 
        sender: 'bot', 
        text: '', 
        timestamp: sendTime, 
        isStreaming: true,
        actions: result.actions 
      }]);

      let currentText = '';
      let index = 0;
      const fullText = result.text;
      
      const streamInterval = setInterval(() => {
        if (index < fullText.length) {
          currentText += fullText[index];
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { 
              sender: 'bot', 
              text: currentText, 
              timestamp: sendTime, 
              isStreaming: true,
              actions: result.actions 
            };
            return next;
          });
          index++;
        } else {
          clearInterval(streamInterval);
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { 
              sender: 'bot', 
              text: fullText, 
              timestamp: getISTTime(), 
              isStreaming: false,
              actions: result.actions 
            };
            return next;
          });
        }
      }, 10);
    }, 450);
  };

  const handleReset = () => {
    setMessages([
      {
        sender: 'bot',
        text: "Conversation reset! Ask me anything about Karan's background, projects, or target roles.",
        timestamp: getISTTime(),
      }
    ]);
  };

  const promptChips = [
    { label: "🎯 Target Roles", query: "What roles is Karan looking for?" },
    { label: "⚡ Gen AI & RAG", query: "Tell me about Karan's Generative AI skills" },
    { label: "📊 Data Science", query: "What are his Data Science & ML projects?" },
    { label: "📈 Data Analytics", query: "What Data Analytics tools does he use?" },
    { label: "🔬 NEURIXA AI", query: "Explain NEURIXA AI project details" },
    { label: "💼 Experience", query: "Tell me about his internship experience" },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="glass-card w-80 sm:w-[420px] h-[520px] mb-4 flex flex-col justify-between overflow-hidden shadow-2xl relative border border-accent-cyan/20"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 border-b border-accent-cyan/15 bg-bg-secondary/60 backdrop-blur-md select-none">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-accent-cyan/30 to-accent-purple/30 flex items-center justify-center border border-accent-cyan/30">
                    <Sparkles className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-bg-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-primary">
                      Karan&apos;s RAG Assistant
                    </span>
                    <span className="px-1.5 py-0.2 rounded bg-accent-cyan/15 text-[9px] font-mono text-accent-cyan border border-accent-cyan/20">
                      v2.0
                    </span>
                  </div>
                  <p className="text-[10px] text-text-muted font-mono">Powered by Context Retrieval</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-text-muted hover:text-accent-cyan hover:bg-accent-cyan/10 transition-colors"
                  title="Reset conversation"
                  aria-label="Reset chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-text-muted hover:text-accent-cyan hover:bg-accent-cyan/10 transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
              {messages.map((msg, idx) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    {isBot && (
                      <div className="w-7 h-7 rounded-lg bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5 text-accent-cyan" />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line text-left shadow-sm flex flex-col ${
                        isBot
                          ? 'bg-bg-secondary/95 border border-accent-cyan/15 text-text-primary font-medium rounded-tl-sm'
                          : 'bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-medium rounded-tr-sm'
                      }`}
                    >
                      <span>{msg.text}</span>
                      
                      {msg.isStreaming && (
                        <span className="inline-block w-1.5 h-3 bg-accent-cyan ml-1 animate-pulse" />
                      )}

                      {/* Action buttons embedded in response */}
                      {isBot && msg.actions && msg.actions.length > 0 && !msg.isStreaming && (
                        <div className="mt-3 pt-2 border-t border-accent-cyan/15 flex flex-wrap gap-1.5">
                          {msg.actions.map((act, aIdx) => (
                            <button
                              key={aIdx}
                              onClick={() => handleAction(act)}
                              className="px-2.5 py-1 rounded-md bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan text-[11px] font-mono font-semibold flex items-center gap-1 transition-all"
                            >
                              <span>{act.label}</span>
                              {act.action === 'link' ? (
                                <ExternalLink className="w-2.5 h-2.5" />
                              ) : act.action === 'download' ? (
                                <Download className="w-2.5 h-2.5" />
                              ) : (
                                <ChevronRight className="w-2.5 h-2.5" />
                              )}
                            </button>
                          ))}
                        </div>
                      )}

                      {msg.timestamp && (
                        <span className={`text-[9px] font-mono mt-1.5 ${isBot ? 'text-text-muted self-start' : 'text-white/80 self-end'}`}>
                          {msg.timestamp} IST
                        </span>
                      )}
                    </div>
                    {!isBot && (
                      <div className="w-7 h-7 rounded-lg bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-3.5 h-3.5 text-accent-purple" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Thinking Indicator */}
              {isThinking && (
                <div className="flex items-center gap-2 text-text-muted text-xs font-mono pl-9">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-[11px]">Searching knowledge base...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Prompt Chips Bar */}
            <div className="px-3 py-2 border-t border-accent-cyan/10 bg-bg-primary/40 backdrop-blur-sm">
              <p className="text-[10px] font-mono text-text-muted mb-1.5 text-left">Suggested Questions:</p>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {promptChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(chip.query)}
                    className="px-2.5 py-1 rounded-full bg-bg-secondary border border-accent-cyan/20 text-[10px] text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 whitespace-nowrap transition-all flex items-center gap-1 shrink-0"
                  >
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-accent-cyan/15 bg-bg-secondary/70 flex items-center gap-2 backdrop-blur-md"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Gen AI, Data Science, roles..."
                className="flex-1 bg-bg-primary/70 border border-accent-cyan/20 focus:border-accent-cyan rounded-xl px-3.5 py-2 text-xs text-text-primary placeholder-text-muted outline-none transition-all focus:shadow-[0_0_10px_rgba(var(--accent-cyan-rgb),0.15)]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white hover:shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.3)] transition-all shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Float Toggle Button */}
      <div className="relative">
        <motion.button
          onClick={() => {
            setIsOpen(!isOpen);
            setHasUnread(false);
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="glass-card w-13 h-13 p-3.5 flex items-center justify-center text-accent-cyan hover:shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.4)] transition-all relative border border-accent-cyan/30"
          title="Ask Karan's AI Assistant"
          aria-label="Toggle AI assistant chat panel"
        >
          <Sparkles className="w-5 h-5 text-accent-cyan animate-pulse" />
          {hasUnread && !isOpen && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent-purple rounded-full border-2 border-bg-primary animate-ping" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
