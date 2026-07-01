'use client';

import React, { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

export default function ParticlesBg() {
  const [init, setInit] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [color, setColor] = useState('#FF9F1C');

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleThemeChange = (e: any) => {
      if (e.detail && e.detail.accentCyan) {
        setColor(e.detail.accentCyan);
      }
    };
    window.addEventListener('themeChange', handleThemeChange as EventListener);
    return () => window.removeEventListener('themeChange', handleThemeChange as EventListener);
  }, []);

  if (!init) return null;

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden h-full w-full">
      {/* Dynamic Background Spotlight */}
      <div className="bg-spotlight" />

      {/* Deepest Layer: Atmospheric Drifting Blobs */}
      <div className="absolute top-[8%] left-[-15%] w-[45vw] h-[45vw] min-w-[350px] rounded-full bg-accent-cyan/4 blur-[135px] blob-1 opacity-70" />
      <div className="absolute top-[48%] right-[-15%] w-[45vw] h-[45vw] min-w-[350px] rounded-full bg-accent-purple/3 blur-[135px] blob-2 opacity-60" />
      <div className="absolute bottom-[8%] left-[-5%] w-[45vw] h-[45vw] min-w-[350px] rounded-full bg-accent-mid/3 blur-[135px] blob-1 opacity-50" />

      {/* Middle Layer: Minimalist Floating Outline Shapes */}
      {/* Shape 1: Large Hollow Circle (Top Left) */}
      <div className="absolute top-[18%] left-[10%] w-[18vw] h-[18vw] min-w-[180px] rounded-full border border-accent-cyan/15 blur-[0.5px] animate-drift-slow" />

      {/* Shape 2: Rotated Floating Square (Middle Right) */}
      <div className="absolute top-[52%] right-[10%] w-[16vw] h-[16vw] min-w-[160px] border border-accent-purple/10 rounded-[20%] blur-[0.5px] rotate-12 animate-drift-reverse" />

      {/* Shape 3: Nested Rings (Bottom Left) */}
      <div className="absolute bottom-[18%] left-[12%] w-[15vw] h-[15vw] min-w-[150px] flex items-center justify-center border border-accent-mid/12 rounded-full blur-[0.5px] animate-drift-slow">
        <div className="w-[65%] h-[65%] border border-accent-mid/8 rounded-full border-dashed" />
      </div>

      {/* Shape 4: Outline Triangle (Bottom Right) */}
      <svg className="absolute bottom-[8%] right-[22%] w-[12vw] h-[12vw] min-w-[120px] text-accent-cyan/10 blur-[0.5px] animate-drift-reverse" viewBox="0 0 100 100">
        <polygon points="50,15 90,85 10,85" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Shape 5: Floating Pill Shape (Hero Right / About Left) */}
      <div className="absolute top-[32%] right-[20%] w-[14vw] h-[7vw] min-w-[150px] rounded-full border border-accent-purple/12 bg-accent-purple/2 blur-[0.5px] animate-drift-slow" />

      <Particles
        id="tsparticles"
        className="w-full h-full"
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          interactivity: {
            detectsOn: "window",
            events: {
              onHover: {
                enable: true,
                mode: "grab",
              },
              onClick: {
                enable: true,
                mode: "push",
              },
            },
            modes: {
              grab: {
                distance: 140,
                links: {
                  opacity: 0.35,
                },
              },
              push: {
                quantity: 4,
              },
            },
          },
          particles: {
            color: {
              value: color,
            },
            links: {
              enable: false,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "out",
              },
              random: true,
              speed: 0.4,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                width: 1000,
                height: 1000,
              },
              value: isMobile ? 35 : 80,
            },
            opacity: {
              value: { min: 0.08, max: 0.28 },
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 0.6, max: 1.8 },
            },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
}
