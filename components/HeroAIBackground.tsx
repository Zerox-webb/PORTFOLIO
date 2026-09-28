'use client';

import React, { useEffect, useRef } from 'react';

interface HeroAIBackgroundProps {
  mouseRef: React.MutableRefObject<{
    x: number;
    y: number;
    targetX: number;
    targetY: number;
    active: boolean;
  }>;
  reducedMotion: boolean;
}

interface NodePoint {
  baseAngle: number;
  baseDist: number;
  radius: number;
  color: string;
  glow: boolean;
  glowRadius: number;
  driftAmp: number;
  driftSpeed: number;
  driftPhase: number;
  type: 'nucleus' | 'primary' | 'secondary' | 'subtle';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: string;
}

interface Connection {
  from: number;
  to: number;
  baseAlpha: number;
  width: number;
}

interface DataPulse {
  connectionIndex: number;
  progress: number;
  speed: number;
  alpha: number;
  length: number;
}

export default function HeroAIBackground({ mouseRef, reducedMotion }: HeroAIBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbitalRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);

  // Parallax offsets interpolated each frame
  const parallaxRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let isMobile = false;
    let isSmall = false;
    let scale = 1;

    // Handle canvas dimensions with Retina DPR support
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      isMobile = width < 768;
      isSmall = width < 480;
      const isTablet = width >= 640 && width < 1024;

      // Responsive center positioning:
      // Mobile: 50-52% horizontal so the core is nicely framed without overflowing right edge
      // Tablet/Desktop: 60-65% horizontal, 47% vertical to sit behind & slightly offset from typography
      cx = width * (isSmall ? 0.50 : width < 640 ? 0.52 : isTablet ? 0.60 : 0.65);
      cy = height * (isSmall ? 0.44 : 0.47);

      // Responsive scale factor (scales both canvas elements and SVG orbital rings)
      scale = isSmall ? 0.44 : width < 640 ? 0.54 : isTablet ? 0.76 : 1.0;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // 1. Organic irregular neural nodes configuration
    const rawNodes: NodePoint[] = [
      // Central Nucleus
      {
        baseAngle: 0,
        baseDist: 0,
        radius: 3.5,
        color: '#FF9D1C',
        glow: true,
        glowRadius: 18,
        driftAmp: 0,
        driftSpeed: 0,
        driftPhase: 0,
        type: 'nucleus',
      },
      // Primary computational nodes
      { baseAngle: -0.42, baseDist: 85, radius: 4.8, color: 'rgba(255, 157, 28, 0.45)', glow: true, glowRadius: 15, driftAmp: 3.5, driftSpeed: 0.0009, driftPhase: 0.2, type: 'primary' },
      { baseAngle: 0.85, baseDist: 115, radius: 4.5, color: 'rgba(255, 122, 24, 0.40)', glow: true, glowRadius: 14, driftAmp: 4.0, driftSpeed: 0.0011, driftPhase: 1.1, type: 'primary' },
      { baseAngle: 2.15, baseDist: 98, radius: 4.0, color: 'rgba(255, 157, 28, 0.35)', glow: false, glowRadius: 0, driftAmp: 3.0, driftSpeed: 0.0008, driftPhase: 2.3, type: 'primary' },
      { baseAngle: 3.35, baseDist: 135, radius: 5.2, color: 'rgba(255, 157, 28, 0.48)', glow: true, glowRadius: 16, driftAmp: 4.5, driftSpeed: 0.0012, driftPhase: 0.8, type: 'primary' },
      { baseAngle: 4.55, baseDist: 90, radius: 3.8, color: 'rgba(255, 122, 24, 0.35)', glow: false, glowRadius: 0, driftAmp: 2.5, driftSpeed: 0.0007, driftPhase: 1.7, type: 'primary' },
      { baseAngle: -1.25, baseDist: 160, radius: 5.0, color: 'rgba(255, 157, 28, 0.45)', glow: true, glowRadius: 15, driftAmp: 4.0, driftSpeed: 0.0010, driftPhase: 2.5, type: 'primary' },
      { baseAngle: 0.22, baseDist: 185, radius: 4.2, color: 'rgba(255, 157, 28, 0.38)', glow: false, glowRadius: 0, driftAmp: 3.2, driftSpeed: 0.0009, driftPhase: 0.4, type: 'primary' },
      { baseAngle: 1.38, baseDist: 170, radius: 4.8, color: 'rgba(255, 122, 24, 0.42)', glow: true, glowRadius: 15, driftAmp: 3.8, driftSpeed: 0.0013, driftPhase: 1.9, type: 'primary' },
      { baseAngle: 2.65, baseDist: 200, radius: 4.0, color: 'rgba(255, 157, 28, 0.35)', glow: false, glowRadius: 0, driftAmp: 3.5, driftSpeed: 0.0008, driftPhase: 3.1, type: 'primary' },
      { baseAngle: 3.82, baseDist: 175, radius: 4.6, color: 'rgba(255, 157, 28, 0.38)', glow: false, glowRadius: 0, driftAmp: 4.2, driftSpeed: 0.0011, driftPhase: 0.6, type: 'primary' },
      { baseAngle: 5.12, baseDist: 215, radius: 5.0, color: 'rgba(255, 122, 24, 0.45)', glow: true, glowRadius: 15, driftAmp: 3.0, driftSpeed: 0.0009, driftPhase: 2.2, type: 'primary' },
      { baseAngle: -0.85, baseDist: 230, radius: 3.8, color: 'rgba(255, 157, 28, 0.32)', glow: false, glowRadius: 0, driftAmp: 4.0, driftSpeed: 0.0010, driftPhase: 1.4, type: 'primary' },

      // Secondary computational nodes
      { baseAngle: -0.15, baseDist: 55, radius: 2.6, color: 'rgba(255, 122, 24, 0.22)', glow: false, glowRadius: 0, driftAmp: 2.0, driftSpeed: 0.0012, driftPhase: 0.5, type: 'secondary' },
      { baseAngle: 1.15, baseDist: 65, radius: 2.8, color: 'rgba(255, 157, 28, 0.25)', glow: false, glowRadius: 0, driftAmp: 2.2, driftSpeed: 0.0010, driftPhase: 1.8, type: 'secondary' },
      { baseAngle: 2.85, baseDist: 60, radius: 2.4, color: 'rgba(184, 131, 76, 0.20)', glow: false, glowRadius: 0, driftAmp: 1.8, driftSpeed: 0.0009, driftPhase: 2.7, type: 'secondary' },
      { baseAngle: 4.10, baseDist: 50, radius: 3.0, color: 'rgba(255, 122, 24, 0.24)', glow: false, glowRadius: 0, driftAmp: 2.4, driftSpeed: 0.0011, driftPhase: 0.9, type: 'secondary' },
      { baseAngle: -0.65, baseDist: 135, radius: 2.8, color: 'rgba(255, 157, 28, 0.22)', glow: false, glowRadius: 0, driftAmp: 2.5, driftSpeed: 0.0008, driftPhase: 1.3, type: 'secondary' },
      { baseAngle: 0.52, baseDist: 145, radius: 2.4, color: 'rgba(184, 131, 76, 0.18)', glow: false, glowRadius: 0, driftAmp: 2.0, driftSpeed: 0.0012, driftPhase: 2.1, type: 'secondary' },
      { baseAngle: 1.75, baseDist: 135, radius: 3.0, color: 'rgba(255, 122, 24, 0.25)', glow: false, glowRadius: 0, driftAmp: 2.8, driftSpeed: 0.0009, driftPhase: 0.7, type: 'secondary' },
      { baseAngle: 3.05, baseDist: 155, radius: 2.5, color: 'rgba(255, 157, 28, 0.20)', glow: false, glowRadius: 0, driftAmp: 2.2, driftSpeed: 0.0010, driftPhase: 3.0, type: 'secondary' },
      { baseAngle: 4.85, baseDist: 145, radius: 2.8, color: 'rgba(184, 131, 76, 0.18)', glow: false, glowRadius: 0, driftAmp: 2.6, driftSpeed: 0.0011, driftPhase: 1.5, type: 'secondary' },
      { baseAngle: -1.60, baseDist: 115, radius: 2.3, color: 'rgba(255, 122, 24, 0.20)', glow: false, glowRadius: 0, driftAmp: 2.1, driftSpeed: 0.0008, driftPhase: 2.4, type: 'secondary' },
      { baseAngle: -0.28, baseDist: 265, radius: 3.0, color: 'rgba(255, 157, 28, 0.22)', glow: false, glowRadius: 0, driftAmp: 3.5, driftSpeed: 0.0009, driftPhase: 0.3, type: 'secondary' },
      { baseAngle: 0.95, baseDist: 250, radius: 2.6, color: 'rgba(184, 131, 76, 0.16)', glow: false, glowRadius: 0, driftAmp: 3.2, driftSpeed: 0.0010, driftPhase: 1.6, type: 'secondary' },
      { baseAngle: 2.30, baseDist: 270, radius: 2.8, color: 'rgba(255, 122, 24, 0.22)', glow: false, glowRadius: 0, driftAmp: 3.8, driftSpeed: 0.0008, driftPhase: 2.8, type: 'secondary' },
      { baseAngle: 3.55, baseDist: 245, radius: 2.5, color: 'rgba(255, 157, 28, 0.18)', glow: false, glowRadius: 0, driftAmp: 3.0, driftSpeed: 0.0011, driftPhase: 0.4, type: 'secondary' },
      { baseAngle: 4.90, baseDist: 280, radius: 2.9, color: 'rgba(184, 131, 76, 0.15)', glow: false, glowRadius: 0, driftAmp: 3.6, driftSpeed: 0.0009, driftPhase: 1.9, type: 'secondary' },

      // Subtle ambient nodes
      { baseAngle: -0.75, baseDist: 310, radius: 1.8, color: 'rgba(184, 131, 76, 0.10)', glow: false, glowRadius: 0, driftAmp: 2.5, driftSpeed: 0.0007, driftPhase: 0.8, type: 'subtle' },
      { baseAngle: 0.40, baseDist: 325, radius: 1.9, color: 'rgba(184, 131, 76, 0.10)', glow: false, glowRadius: 0, driftAmp: 2.8, driftSpeed: 0.0008, driftPhase: 2.2, type: 'subtle' },
      { baseAngle: 1.80, baseDist: 300, radius: 1.8, color: 'rgba(184, 131, 76, 0.09)', glow: false, glowRadius: 0, driftAmp: 2.2, driftSpeed: 0.0006, driftPhase: 1.4, type: 'subtle' },
      { baseAngle: 3.20, baseDist: 320, radius: 2.0, color: 'rgba(184, 131, 76, 0.10)', glow: false, glowRadius: 0, driftAmp: 3.0, driftSpeed: 0.0009, driftPhase: 2.9, type: 'subtle' },
      { baseAngle: 4.40, baseDist: 315, radius: 1.7, color: 'rgba(184, 131, 76, 0.08)', glow: false, glowRadius: 0, driftAmp: 2.4, driftSpeed: 0.0007, driftPhase: 0.5, type: 'subtle' },
    ];

    // Synaptic connections between key nodes
    const rawConnections: Connection[] = [
      // Nucleus links
      { from: 0, to: 1, baseAlpha: 0.12, width: 0.8 },
      { from: 0, to: 3, baseAlpha: 0.10, width: 0.7 },
      { from: 0, to: 4, baseAlpha: 0.11, width: 0.8 },
      { from: 0, to: 5, baseAlpha: 0.09, width: 0.7 },
      { from: 0, to: 13, baseAlpha: 0.08, width: 0.6 },
      { from: 0, to: 14, baseAlpha: 0.08, width: 0.6 },
      { from: 0, to: 16, baseAlpha: 0.09, width: 0.6 },

      // Primary ring interconnections
      { from: 1, to: 2, baseAlpha: 0.10, width: 0.7 },
      { from: 1, to: 7, baseAlpha: 0.09, width: 0.7 },
      { from: 1, to: 17, baseAlpha: 0.07, width: 0.6 },
      { from: 2, to: 8, baseAlpha: 0.08, width: 0.6 },
      { from: 2, to: 18, baseAlpha: 0.06, width: 0.5 },
      { from: 3, to: 4, baseAlpha: 0.10, width: 0.7 },
      { from: 3, to: 9, baseAlpha: 0.07, width: 0.6 },
      { from: 4, to: 10, baseAlpha: 0.09, width: 0.7 },
      { from: 4, to: 20, baseAlpha: 0.06, width: 0.5 },
      { from: 5, to: 11, baseAlpha: 0.08, width: 0.6 },
      { from: 5, to: 6, baseAlpha: 0.09, width: 0.6 },
      { from: 6, to: 12, baseAlpha: 0.08, width: 0.6 },
      { from: 7, to: 8, baseAlpha: 0.09, width: 0.7 },
      { from: 7, to: 23, baseAlpha: 0.06, width: 0.5 },
      { from: 8, to: 9, baseAlpha: 0.07, width: 0.6 },
      { from: 9, to: 10, baseAlpha: 0.08, width: 0.6 },
      { from: 10, to: 11, baseAlpha: 0.09, width: 0.7 },
      { from: 11, to: 12, baseAlpha: 0.07, width: 0.6 },
      { from: 12, to: 6, baseAlpha: 0.08, width: 0.6 },

      // Secondary linkages
      { from: 13, to: 1, baseAlpha: 0.07, width: 0.5 },
      { from: 14, to: 2, baseAlpha: 0.06, width: 0.5 },
      { from: 15, to: 3, baseAlpha: 0.07, width: 0.5 },
      { from: 16, to: 5, baseAlpha: 0.06, width: 0.5 },
      { from: 17, to: 6, baseAlpha: 0.07, width: 0.5 },
      { from: 18, to: 7, baseAlpha: 0.06, width: 0.5 },
      { from: 19, to: 8, baseAlpha: 0.07, width: 0.5 },
      { from: 20, to: 10, baseAlpha: 0.06, width: 0.5 },
      { from: 21, to: 11, baseAlpha: 0.07, width: 0.5 },
      { from: 23, to: 24, baseAlpha: 0.05, width: 0.5 },
      { from: 25, to: 9, baseAlpha: 0.06, width: 0.5 },
      { from: 26, to: 10, baseAlpha: 0.05, width: 0.5 },
    ];

    // Data pulses traveling across neural network pathways
    const dataPulses: DataPulse[] = [
      { connectionIndex: 0, progress: 0.1, speed: 0.007, alpha: 0.65, length: 0.22 },
      { connectionIndex: 3, progress: 0.6, speed: 0.009, alpha: 0.55, length: 0.18 },
      { connectionIndex: 7, progress: 0.3, speed: 0.006, alpha: 0.60, length: 0.25 },
      { connectionIndex: 12, progress: 0.8, speed: 0.008, alpha: 0.50, length: 0.20 },
      { connectionIndex: 18, progress: 0.4, speed: 0.007, alpha: 0.58, length: 0.22 },
      { connectionIndex: 21, progress: 0.9, speed: 0.006, alpha: 0.52, length: 0.20 },
    ];

    // Microscopic particles count: tuned for buttery 60fps across mobile/desktop
    const particleCount = isSmall ? 16 : isMobile ? 22 : 44;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        size: 0.9 + Math.random() * 1.6,
        baseAlpha: 0.06 + Math.random() * 0.12,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.0015 + Math.random() * 0.002,
        color: Math.random() > 0.3 ? '#FF9D1C' : '#FF7A18',
      });
    }

    let time = 0;

    // Static low-opacity snapshot if prefers-reduced-motion is active
    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);

      const activeConns = isMobile ? rawConnections.slice(0, 16) : rawConnections;
      activeConns.forEach((conn) => {
        const nA = rawNodes[conn.from];
        const nB = rawNodes[conn.to];
        if (!nA || !nB) return;

        const xA = cx + Math.cos(nA.baseAngle) * nA.baseDist * scale;
        const yA = cy + Math.sin(nA.baseAngle) * nA.baseDist * scale;
        const xB = cx + Math.cos(nB.baseAngle) * nB.baseDist * scale;
        const yB = cy + Math.sin(nB.baseAngle) * nB.baseDist * scale;

        ctx.beginPath();
        ctx.moveTo(xA, yA);
        ctx.lineTo(xB, yB);
        ctx.strokeStyle = `rgba(255, 157, 28, ${conn.baseAlpha * 0.6})`;
        ctx.lineWidth = conn.width;
        ctx.stroke();
      });

      const activeNodes = isMobile ? rawNodes.slice(0, 15) : rawNodes;
      activeNodes.forEach((node) => {
        const nx = cx + Math.cos(node.baseAngle) * node.baseDist * scale;
        const ny = cy + Math.sin(node.baseAngle) * node.baseDist * scale;

        ctx.beginPath();
        ctx.arc(nx, ny, node.radius * scale * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
      });

      if (orbitalRef.current) {
        orbitalRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    // 60fps rAF Animation Loop
    const animate = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const m = mouseRef.current;
      const isHoverActive = m.active && m.x > -500;

      // Parallax Shift for Central Core (5-14px max, 0 on non-hover)
      const maxShift = isMobile ? 5 : 12;
      if (isHoverActive) {
        parallaxRef.current.targetX = Math.max(-maxShift, Math.min(maxShift, ((m.x - cx) / (width * 0.5)) * maxShift));
        parallaxRef.current.targetY = Math.max(-maxShift, Math.min(maxShift, ((m.y - cy) / (height * 0.5)) * maxShift));
      } else {
        parallaxRef.current.targetX = 0;
        parallaxRef.current.targetY = 0;
      }

      parallaxRef.current.x += (parallaxRef.current.targetX - parallaxRef.current.x) * 0.08;
      parallaxRef.current.y += (parallaxRef.current.targetY - parallaxRef.current.y) * 0.08;

      const currentCx = cx + parallaxRef.current.x;
      const currentCy = cy + parallaxRef.current.y;

      // Sync SVG orbital rings container parallax AND scale
      if (orbitalRef.current) {
        orbitalRef.current.style.transform = `translate3d(${currentCx}px, ${currentCy}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      // Gentle nucleus breathing (Spec 9)
      const breathingPhase = Math.sin(time * 0.02);
      const nucleusScale = 0.98 + 0.04 * (0.5 + 0.5 * breathingPhase);
      const nucleusOpacity = 0.45 + 0.30 * (0.5 + 0.5 * breathingPhase);

      // Compute live positions of all neural nodes
      const computedNodes = rawNodes.map((node) => {
        let driftX = 0;
        let driftY = 0;

        if (node.type !== 'nucleus') {
          const phase = time * node.driftSpeed + node.driftPhase;
          driftX = Math.sin(phase) * node.driftAmp * scale;
          driftY = Math.cos(phase * 0.85) * node.driftAmp * scale;
        }

        const baseDistScaled = node.baseDist * scale;
        const nx = currentCx + Math.cos(node.baseAngle) * baseDistScaled + driftX;
        const ny = currentCy + Math.sin(node.baseAngle) * baseDistScaled + driftY;

        let proximityBoost = 0;
        if (isHoverActive) {
          const distToMouse = Math.hypot(m.x - nx, m.y - ny);
          if (distToMouse < 130) {
            proximityBoost = Math.max(0, 1 - distToMouse / 130);
          }
        }

        return {
          ...node,
          x: nx,
          y: ny,
          proximityBoost,
        };
      });

      // Draw Synaptic Connecting Lines (Spec 6)
      const activeConnections = isMobile ? rawConnections.slice(0, 16) : rawConnections;
      activeConnections.forEach((conn) => {
        const nodeA = computedNodes[conn.from];
        const nodeB = computedNodes[conn.to];
        if (!nodeA || !nodeB) return;

        const maxProx = Math.max(nodeA.proximityBoost, nodeB.proximityBoost);
        const lineAlpha = Math.min(0.22, conn.baseAlpha + maxProx * 0.12);

        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);

        const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
        grad.addColorStop(0, `rgba(255, 157, 28, ${lineAlpha})`);
        grad.addColorStop(0.5, `rgba(255, 157, 28, ${lineAlpha * 0.85})`);
        grad.addColorStop(1, `rgba(255, 157, 28, ${lineAlpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = conn.width * (1 + maxProx * 0.25);
        ctx.stroke();
      });

      // Draw Traveling Neural Data Pulses
      const activePulses = isMobile ? dataPulses.slice(0, 3) : dataPulses;
      activePulses.forEach((pulse) => {
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulse.progress = 0;
          pulse.connectionIndex = Math.floor(Math.random() * activeConnections.length);
        }

        const conn = activeConnections[pulse.connectionIndex];
        if (!conn) return;
        const nA = computedNodes[conn.from];
        const nB = computedNodes[conn.to];
        if (!nA || !nB) return;

        const pX = nA.x + (nB.x - nA.x) * pulse.progress;
        const pY = nA.y + (nB.y - nA.y) * pulse.progress;

        const pPrevX = nA.x + (nB.x - nA.x) * Math.max(0, pulse.progress - pulse.length);
        const pPrevY = nA.y + (nB.y - nA.y) * Math.max(0, pulse.progress - pulse.length);

        ctx.beginPath();
        ctx.moveTo(pPrevX, pPrevY);
        ctx.lineTo(pX, pY);
        ctx.strokeStyle = `rgba(255, 157, 28, ${pulse.alpha * 0.7})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pX, pY, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 241, 232, ${pulse.alpha})`;
        ctx.fill();
      });

      // Draw Neural Nodes (Spec 5)
      const activeNodes = isMobile ? computedNodes.slice(0, 16) : computedNodes;
      activeNodes.forEach((node) => {
        const isNucleus = node.type === 'nucleus';
        const finalRadius = (node.radius + node.proximityBoost * 1.4) * scale * (isNucleus ? nucleusScale : 1);

        if (node.glow || node.proximityBoost > 0.1) {
          const glowR = (node.glowRadius || 14) * (1 + node.proximityBoost * 0.4) * scale;
          const glowAlpha = isNucleus
            ? nucleusOpacity * 0.42
            : (0.14 + node.proximityBoost * 0.32) * (node.glow ? 1 : 0.6);

          const glowGrad = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowR);
          glowGrad.addColorStop(0, `rgba(255, 157, 28, ${glowAlpha})`);
          glowGrad.addColorStop(0.35, `rgba(255, 157, 28, ${glowAlpha * 0.35})`);
          glowGrad.addColorStop(1, 'rgba(255, 157, 28, 0)');

          ctx.beginPath();
          ctx.arc(node.x, node.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = glowGrad;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, finalRadius, 0, Math.PI * 2);
        if (isNucleus) {
          ctx.fillStyle = `rgba(255, 157, 28, ${nucleusOpacity})`;
        } else {
          ctx.fillStyle = node.color;
        }
        ctx.fill();

        if (node.type === 'primary' || isNucleus) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, Math.max(0.8, finalRadius * 0.4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 241, 232, ${0.45 + node.proximityBoost * 0.45})`;
          ctx.fill();
        }
      });

      // Draw Floating Microscopic Particles (Spec 10)
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (isHoverActive) {
          const dx = p.x - m.x;
          const dy = p.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 85 && dist > 1) {
            const force = (1 - dist / 85) * 0.35;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        p.pulsePhase += p.pulseSpeed;
        const currentAlpha = p.baseAlpha + Math.sin(p.pulsePhase) * 0.04;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.04, Math.min(0.25, currentAlpha));
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [mouseRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* LAYER 0: Base Deep Cinematic Background (Spec 2) */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 66% 47%, rgba(255, 157, 28, 0.038) 0%, transparent 42%),
            radial-gradient(circle at 60% 50%, rgba(255, 122, 24, 0.024) 0%, transparent 58%),
            linear-gradient(180deg, #050505 0%, #080706 50%, #050505 100%)
          `,
        }}
      />

      {/* LAYER 1: Soft Atmospheric AI Core Ambient Glow (Spec 3 & 11) */}
      <div
        className="absolute top-[44%] sm:top-[47%] left-1/2 sm:left-[60%] lg:left-[65%] -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] md:w-[680px] lg:w-[820px] h-[340px] sm:h-[500px] md:h-[680px] lg:h-[820px] rounded-full blur-[80px] sm:blur-[110px] lg:blur-[140px] opacity-100 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 157, 28, 0.08) 0%, rgba(255, 122, 24, 0.03) 40%, transparent 70%)',
        }}
      />

      {/* LAYER 1.5: Editorial Typography Contrast Shield (Spec 16) */}
      {/* Mobile: centered radial shield. Desktop: directional 90deg gradient */}
      <div
        className="block sm:hidden absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(ellipse 95% 75% at 50% 45%, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.60) 55%, transparent 85%)',
        }}
      />
      <div
        className="hidden sm:block absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: 'linear-gradient(90deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.65) 35%, rgba(5,5,5,0.22) 68%, transparent 100%)',
        }}
      />


      {/* LAYER 3 & 4: High-Performance Canvas for Particles + Neural Network (Spec 4, 5, 6, 10) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
        style={{ willChange: 'transform' }}
      />

      {/* LAYER 5: Computational Broken Orbital Rings (Spec 7 & 8) */}
      {/* Positioned and scaled dynamically via rAF to match canvas scaling on mobile & desktop */}
      <div
        ref={orbitalRef}
        className="absolute top-0 left-0 w-[720px] h-[720px] pointer-events-none z-[4] transition-opacity duration-700 opacity-90"
        style={{ willChange: 'transform', transformOrigin: 'center center' }}
      >
        <svg
          viewBox="-360 -360 720 720"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ring 1 (Inner ~180px diameter, r=90) - Duration 24s CCW */}
          <g className={reducedMotion ? '' : 'animate-[spin_24s_linear_infinite_reverse]'}>
            <circle
              cx="0"
              cy="0"
              r="90"
              stroke="#FF9D1C"
              strokeWidth="0.8"
              strokeDasharray="6 14 3 20"
              opacity="0.22"
            />
            <path
              d="M 0 -90 A 90 90 0 0 1 78 -45"
              stroke="#FF9D1C"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.38"
            />
          </g>

          {/* Ring 2 (Middle ~280px diameter, r=140) - Duration 38s CW */}
          <g className={reducedMotion ? '' : 'animate-[spin_38s_linear_infinite]'}>
            <circle
              cx="0"
              cy="0"
              r="140"
              stroke="#FF7A18"
              strokeWidth="0.65"
              strokeDasharray="24 35 8 18 45 60"
              opacity="0.18"
            />
            <path
              d="M -140 0 A 140 140 0 0 1 -70 -121"
              stroke="#FF7A18"
              strokeWidth="1.0"
              strokeLinecap="round"
              opacity="0.32"
            />
          </g>

          {/* Ring 3 (Outer ~400px diameter, r=200) - Duration 52s CCW */}
          <g className={reducedMotion ? '' : 'animate-[spin_52s_linear_infinite_reverse]'}>
            <circle
              cx="0"
              cy="0"
              r="200"
              stroke="#FF9D1C"
              strokeWidth="0.75"
              strokeDasharray="80 70 14 28 140 90"
              opacity="0.14"
            />
            <circle
              cx="0"
              cy="0"
              r="200"
              stroke="#FF9D1C"
              strokeWidth="0.4"
              strokeDasharray="3 12"
              opacity="0.10"
            />
          </g>

          {/* Ring 4 (Large ~550px diameter, r=275) - Hidden on mobile to prevent clutter */}
          <g className={reducedMotion ? 'hidden sm:block' : 'hidden sm:block animate-[spin_65s_linear_infinite]'}>
            <circle
              cx="0"
              cy="0"
              r="275"
              stroke="#B8834C"
              strokeWidth="0.55"
              strokeDasharray="160 120 30 50 200 140"
              opacity="0.10"
            />
          </g>

          {/* Ring 5 (Very Large ~700px diameter, r=350) - Hidden on mobile to prevent clutter */}
          <g className={reducedMotion ? 'hidden sm:block' : 'hidden sm:block animate-[spin_80s_linear_infinite_reverse]'}>
            <circle
              cx="0"
              cy="0"
              r="350"
              stroke="#FF9D1C"
              strokeWidth="0.5"
              strokeDasharray="240 180 50 100"
              opacity="0.06"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
