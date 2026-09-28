'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Sparkles, Network, Database, Terminal, FastForward, Activity, Zap, Layers, Binary, ShieldCheck } from 'lucide-react';

const aiLoadingSteps = [
  { title: "INITIALIZING NEURAL NETWORK...", detail: "Allocating CUDA Tensors & Model Weights (8B Params)" },
  { title: "CONNECTING RAG & VECTOR PIPELINE...", detail: "Indexing Llama-3 & LangChain Embeddings (1536-dim)" },
  { title: "COMPILING PREDICTIVE ML MODELS...", detail: "Evaluating Precision & Recall (88% Accuracy Benchmark)" },
  { title: "SYNCHRONIZING ANALYTICS ENGINE...", detail: "Mounting Power BI & Real-Time Data Streams" },
  { title: "NEURAL AGENT ONLINE // READY", detail: "Karan's AI Portfolio Fully Loaded" }
];

const aiTerminalLogs = [
  "> torch.cuda.set_device('NVIDIA_RTX_3090')",
  "> model = AutoModelForCausalLM.from_pretrained('meta-llama/Llama-3-8B')",
  "> vector_store.connect(index='kkm_portfolio_embeddings')",
  "> rag_retriever.query(top_k=5, reranker='cross-encoder')",
  "> eval_metrics = { 'accuracy': 0.884, 'f1_score': 0.892 }",
  "> ai_agent.launch(interface='portfolio_v2.6')"
];

const aiTelemetries = [
  { label: "PARMS", val: "8B_LLAMA3" },
  { label: "EMBEDDINGS", val: "1536_DIM" },
  { label: "ATTENTION", val: "MULTI_HEAD" },
  { label: "QUANT", val: "INT4_CUDA" }
];

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [currentLog, setCurrentLog] = useState(0);

  // SVG Circle Parameters
  const size = 270;
  const radius = 100;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const triggerExit = () => {
    setIsExiting(true);
    setTimeout(() => {
      setLoading(false);
    }, 950);
  };

  const handleSkip = () => {
    setProgress(100);
    triggerExit();
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLoading(false);
      return;
    }

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          triggerExit();
          return 100;
        }
        return Math.min(100, prev + 2);
      });
    }, 16); // ~1.2s smooth & snappy loading animation on every load

    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < aiLoadingSteps.length - 1 ? prev + 1 : prev));
    }, 240);

    const logInterval = setInterval(() => {
      setCurrentLog((prev) => (prev < aiTerminalLogs.length - 1 ? prev + 1 : prev));
    }, 180);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden font-sans">
          
          {/* Top Vault Shutter */}
          <motion.div
            initial={{ y: 0 }}
            animate={isExiting ? { y: '-100%' } : { y: 0 }}
            transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#030712] pointer-events-auto z-10"
          />

          {/* Bottom Vault Shutter */}
          <motion.div
            initial={{ y: 0 }}
            animate={isExiting ? { y: '100%' } : { y: 0 }}
            transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#030712] pointer-events-auto z-10"
          />

          {/* Main Full-Screen Content Layer */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={isExiting ? { opacity: 0, scale: 1.15, filter: 'blur(16px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.87, 0, 0.13, 1] }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-between p-6 md:p-10 pointer-events-auto"
          >
            {/* Top AI HUD Header */}
            <div className="w-full max-w-5xl flex justify-between items-center text-[10px] md:text-xs font-mono text-text-muted border-b border-accent-cyan/20 pb-4 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-cyan"></span>
                </span>
                <span className="text-accent-cyan font-bold tracking-widest uppercase flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
                  <span>KKM_AI_NEURAL_NODE // v2.6</span>
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-6 text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-accent-purple" />
                  <span>CUDA: ACTIVE [1420 TFLOPS]</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" />
                  <span>RAG_INDEX: ONLINE</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-pink-400" />
                  <span>LOSS: 0.041</span>
                </span>
              </div>

              <button
                onClick={handleSkip}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan transition-all text-[11px] font-mono hover:scale-105 shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.25)]"
              >
                <span>SKIP AI INTRO</span>
                <FastForward className="w-3 h-3" />
              </button>
            </div>

            {/* Central AI Synapse Core & Circular Progress */}
            <div className="flex flex-col items-center justify-center space-y-8 my-auto relative w-full max-w-lg">
              
              {/* AI Neural Mesh Glow Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-accent-cyan/20 via-accent-purple/20 to-accent-mid/15 blur-[110px] animate-pulse pointer-events-none" />

              {/* FLOATING GENAI TOPIC NODES BACKGROUND ORBIT */}
              <div className="absolute -inset-10 md:-inset-16 pointer-events-none flex items-center justify-center">
                
                {/* Clockwise Orbit Ring 1 */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full relative"
                >
                  {/* GenAI Topic Node 1: RAG */}
                  <div className="absolute -top-2 left-4 md:left-8 px-2.5 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/40 text-[10px] font-mono font-semibold text-accent-cyan shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.3)] backdrop-blur-md flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
                    ⚡ RAG_PIPELINE
                  </div>

                  {/* GenAI Topic Node 2: Llama 3 */}
                  <div className="absolute top-1/4 -right-4 md:-right-8 px-2.5 py-1 rounded-full bg-accent-purple/15 border border-accent-purple/40 text-[10px] font-mono font-semibold text-accent-purple shadow-[0_0_12px_rgba(var(--accent-purple-rgb),0.3)] backdrop-blur-md flex items-center gap-1">
                    🦙 LLAMA_3_8B
                  </div>

                  {/* GenAI Topic Node 3: Vector Embeddings */}
                  <div className="absolute bottom-4 left-2 md:left-6 px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-[10px] font-mono font-semibold text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)] backdrop-blur-md flex items-center gap-1">
                    📐 VECTOR_SEARCH_1536D
                  </div>

                  {/* GenAI Topic Node 4: Prompt Engineering */}
                  <div className="absolute -bottom-2 right-8 md:right-12 px-2.5 py-1 rounded-full bg-pink-400/15 border border-pink-400/40 text-[10px] font-mono font-semibold text-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.3)] backdrop-blur-md flex items-center gap-1">
                    🎯 PROMPT_ENGINEERING
                  </div>
                </motion.div>

                {/* Counter-Clockwise Orbit Ring 2 */}
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full absolute inset-0"
                >
                  {/* GenAI Topic Node 5: LangChain */}
                  <div className="absolute top-1/3 -left-6 md:-left-10 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[10px] font-mono font-semibold text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.3)] backdrop-blur-md flex items-center gap-1">
                    🔗 LANGCHAIN_ORCH
                  </div>

                  {/* GenAI Topic Node 6: Attention Mechanism */}
                  <div className="absolute -top-4 right-1/4 px-2.5 py-1 rounded-full bg-indigo-400/15 border border-indigo-400/40 text-[10px] font-mono font-semibold text-indigo-300 shadow-[0_0_12px_rgba(129,140,248,0.3)] backdrop-blur-md flex items-center gap-1">
                    🧠 ATTENTION_HEADS
                  </div>

                  {/* GenAI Topic Node 7: Ollama Local LLM */}
                  <div className="absolute bottom-1/4 -right-6 md:-right-10 px-2.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-[10px] font-mono font-semibold text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)] backdrop-blur-md flex items-center gap-1">
                    ⚙️ OLLAMA_LOCAL_LLM
                  </div>

                  {/* GenAI Topic Node 8: LoRA Fine-Tuning */}
                  <div className="absolute bottom-1/3 left-1/4 px-2.5 py-1 rounded-full bg-rose-400/15 border border-rose-400/40 text-[10px] font-mono font-semibold text-rose-300 shadow-[0_0_12px_rgba(251,113,133,0.3)] backdrop-blur-md flex items-center gap-1">
                    🔬 LORA_FINETUNING
                  </div>
                </motion.div>

              </div>

              {/* CIRCULAR AI NEURAL CORE RING */}
              <motion.div 
                animate={isExiting ? { scale: 2.2, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
                className="relative w-68 h-68 md:w-76 md:h-76 flex items-center justify-center"
              >
                {/* Outer Rotating Cyber Hex / Synapse Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-dashed border-accent-cyan/30 pointer-events-none"
                />

                {/* Inner Counter-Spinning Synapse Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 rounded-full border-2 border-accent-purple/40 border-t-transparent border-b-transparent pointer-events-none"
                />

                {/* SVG Circular Progress Arc with Glowing Gradient */}
                <svg 
                  width={size} 
                  height={size} 
                  viewBox={`0 0 ${size} ${size}`}
                  className="transform -rotate-90 drop-shadow-[0_0_25px_rgba(var(--accent-cyan-rgb),0.5)]"
                >
                  <defs>
                    <linearGradient id="aiCircleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF9D1C" />
                      <stop offset="50%" stopColor="#FF7A18" />
                      <stop offset="100%" stopColor="#E76F51" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background Track Ring */}
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="rgba(15, 23, 42, 0.9)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                  />

                  {/* Animated Gradient Progress Arc */}
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="url(#aiCircleGradient)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-[stroke-dashoffset] duration-200 ease-out"
                  />
                </svg>

                {/* Rotating Plasma Synapse Node around 360° Perimeter */}
                <div 
                  className="absolute inset-0 pointer-events-none transition-transform duration-200 ease-out"
                  style={{ transform: `rotate(${(progress / 100) * 360 - 90}deg)` }}
                >
                  <div 
                    className="absolute top-1/2 right-[27px] md:right-[31px] -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-accent-cyan shadow-[0_0_20px_rgba(var(--accent-cyan-rgb),0.8),0_0_35px_rgba(var(--accent-purple-rgb),0.6)] flex items-center justify-center"
                  >
                    <span className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
                  </div>
                </div>

                {/* Center AI Core Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  
                  {/* Glowing AI Brain / Neural Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-accent-cyan/30 via-[#0a0f1d] to-accent-purple/30 border border-accent-cyan/40 flex items-center justify-center shadow-[0_0_30px_rgba(var(--accent-cyan-rgb),0.35)] mb-2 backdrop-blur-xl">
                    <Brain className="w-7 h-7 text-accent-cyan animate-pulse" />
                  </div>

                  {/* Digital Percentage Display */}
                  <motion.span 
                    key={progress}
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="text-4xl md:text-5xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-purple drop-shadow-[0_0_15px_rgba(var(--accent-cyan-rgb),0.4)]"
                  >
                    {progress}%
                  </motion.span>

                  <span className="font-mono text-[10px] font-bold text-accent-cyan tracking-widest uppercase mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-accent-purple animate-spin" />
                    <span>AI MATRIX CORE</span>
                  </span>
                </div>
              </motion.div>

              {/* AI Step Title Readout */}
              <div className="text-center space-y-1 px-4 min-h-[52px] flex flex-col justify-center">
                <motion.div
                  key={textIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-1"
                >
                  <p className="font-mono text-sm md:text-base font-bold text-accent-cyan tracking-wider flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4 text-accent-cyan animate-pulse" />
                    <span>{aiLoadingSteps[textIndex].title}</span>
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    {aiLoadingSteps[textIndex].detail}
                  </p>
                </motion.div>
              </div>

              {/* AI Telemetry Badges Matrix (NO progress bar lines) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full font-mono">
                {aiTelemetries.map((item) => (
                  <div 
                    key={item.label} 
                    className="px-2.5 py-1.5 rounded-lg bg-[#0a0f1d]/80 border border-accent-cyan/25 flex flex-col items-center justify-center shadow-[0_0_12px_rgba(var(--accent-cyan-rgb),0.1)] backdrop-blur-md"
                  >
                    <span className="text-[9px] text-text-muted font-bold tracking-wider">{item.label}</span>
                    <span className="text-[11px] font-bold text-accent-cyan">{item.val}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom AI Live Kernel Stream Console */}
            <div className="w-full max-w-2xl bg-[#080d1a]/90 border border-accent-cyan/25 rounded-xl p-3.5 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-accent-cyan/15">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
                  <span className="font-mono text-[10px] font-semibold text-text-secondary uppercase tracking-wider">
                    AI Model Runtime Stream
                  </span>
                </div>
                <span className="font-mono text-[9px] text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/30">
                  GPU_CUDA_READY
                </span>
              </div>
              <div className="font-mono text-xs text-emerald-400/90 h-5 overflow-hidden text-left flex items-center">
                <span className="truncate">{aiTerminalLogs[currentLog]}</span>
                <span className="w-1.5 h-3 bg-accent-cyan ml-1 animate-pulse" />
              </div>
            </div>

          </motion.div>

          {/* Flash Portal Wave Burst */}
          {isExiting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 3] }}
              transition={{ duration: 0.85, ease: [0.87, 0, 0.13, 1] }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-accent-cyan via-accent-mid to-accent-purple blur-[90px] z-30 pointer-events-none"
            />
          )}

        </div>
      )}
    </AnimatePresence>
  );
}
