import React, { useEffect, useState, useRef } from "react";
import { Butterfly } from "../types";

// Colors that fit the pastel aesthetic theme
const AESTHETIC_COLORS = [
  { name: "Rose Blush", left: "#fbcfe8", right: "#f472b6", accent: "#db2777" },
  { name: "Lilac Sky", left: "#e9d5ff", right: "#c084fc", accent: "#9333ea" },
  { name: "Golden Glow", left: "#fde68a", right: "#f59e0b", accent: "#d97706" },
  { name: "Teal Breeze", left: "#ccfbf1", right: "#2dd4bf", accent: "#0d9488" },
  { name: "Peach Coral", left: "#fed7aa", right: "#fb923c", accent: "#ea580c" },
  { name: "Soft Mint", left: "#d9f99d", right: "#a3e635", accent: "#65a30d" }
];

interface ButterflyCanvasProps {
  onButterflyClick?: (colorName: string) => void;
}

export const ButterflyCanvas: React.FC<ButterflyCanvasProps> = ({ onButterflyClick }) => {
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  // Initialize random background butterflies
  useEffect(() => {
    const initialButterflies: Butterfly[] = Array.from({ length: 12 }).map((_, i) => {
      const colorSet = AESTHETIC_COLORS[i % AESTHETIC_COLORS.length];
      return {
        id: `bg-bf-${i}`,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 10,
        size: Math.random() * 24 + 18,
        color: colorSet.left,
        speedX: Math.random() * 0.15 + 0.05,
        speedY: Math.random() * 0.15 + 0.1,
        delay: Math.random() * 3,
        scale: Math.random() * 0.4 + 0.8,
        rotation: Math.random() * 30 - 15,
        flapSpeed: Math.random() * 0.2 + 0.25
      };
    });
    setButterflies(initialButterflies);
  }, []);

  // Update butterfly coordinates in animation loop
  useEffect(() => {
    const updatePositions = () => {
      timeRef.current += 1;
      setButterflies((prev) =>
        prev.map((bf) => {
          // Calculate side drift using a sine wave
          const drift = Math.sin((timeRef.current * 0.02) + Number(bf.id.substring(bf.id.length - 2)) || 0) * bf.speedX;
          let nextY = bf.y - bf.speedY;
          let nextX = bf.x + drift;

          // If it floats off the top, reset to the bottom
          if (nextY < -10) {
            nextY = 110;
            nextX = Math.random() * 90 + 5;
          }

          // Keep within X bounds smoothly
          if (nextX < -5) nextX = 105;
          if (nextX > 105) nextX = -5;

          return {
            ...bf,
            x: nextX,
            y: nextY,
          };
        })
      );
      animationRef.current = requestAnimationFrame(updatePositions);
    };

    animationRef.current = requestAnimationFrame(updatePositions);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // Handle click on canvas to spawn a new butterfly
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    // Prevent spawning if clicked on interactive buttons
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("input") || target.closest("a") || target.closest(".interactive-card")) {
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    const randomColorSet = AESTHETIC_COLORS[Math.floor(Math.random() * AESTHETIC_COLORS.length)];
    
    const newButterfly: Butterfly = {
      id: `spawned-${Date.now()}-${Math.random()}`,
      x: clickX,
      y: clickY,
      size: Math.random() * 20 + 22,
      color: randomColorSet.left,
      speedX: Math.random() * 0.25 + 0.1,
      speedY: Math.random() * 0.2 + 0.15,
      delay: 0,
      scale: 1.1,
      rotation: Math.random() * 40 - 20,
      flapSpeed: Math.random() * 0.15 + 0.2
    };

    if (onButterflyClick) {
      onButterflyClick(randomColorSet.name);
    }

    setButterflies((prev) => {
      // Limit total butterflies to prevent lag, keeping at most 24 total
      const spawnedOnly = prev.filter(b => b.id.startsWith("spawned-"));
      const bgOnly = prev.filter(b => b.id.startsWith("bg-"));
      
      let nextSpawned = [...spawnedOnly, newButterfly];
      if (nextSpawned.length > 12) {
        nextSpawned.shift(); // Remove oldest custom spawned butterfly
      }
      return [...bgOnly, ...nextSpawned];
    });
  };

  return (
    <div
      ref={containerRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-auto cursor-pointer select-none"
      style={{ zIndex: 10 }}
    >
      {/* Decorative instructional tooltip on floating butterflies */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xs text-rose-500/60 font-cursive tracking-wider pointer-events-none select-none text-center sm:block hidden">
        ✨ Tap anywhere to summon a magical fluttering butterfly ✨
      </div>

      {butterflies.map((bf) => {
        // Find the color set details to draw custom gradient or matches
        const colorSet = AESTHETIC_COLORS.find(c => c.left === bf.color) || AESTHETIC_COLORS[0];

        return (
          <div
            key={bf.id}
            id={`bf-entity-${bf.id}`}
            className="absolute transition-transform duration-100 ease-out pointer-events-none"
            style={{
              left: `${bf.x}%`,
              top: `${bf.y}%`,
              width: `${bf.size}px`,
              height: `${bf.size}px`,
              transform: `translate(-50%, -50%) scale(${bf.scale}) rotate(${bf.rotation}deg)`,
              filter: `drop-shadow(0 2px 8px ${colorSet.accent}30)`,
            }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              style={{ overflow: "visible" }}
            >
              <defs>
                <linearGradient id={`left-wing-${bf.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={colorSet.left} />
                  <stop offset="100%" stopColor={colorSet.right} />
                </linearGradient>
                <linearGradient id={`right-wing-${bf.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={colorSet.left} />
                  <stop offset="100%" stopColor={colorSet.right} />
                </linearGradient>
              </defs>

              {/* Left Wing Group */}
              <g 
                className="animate-flap-left"
                style={{ animationDuration: `${bf.flapSpeed}s` }}
              >
                <path
                  d="M50 50 C20 10, 5 40, 50 60 C30 80, 15 100, 50 80 Z"
                  fill={`url(#left-wing-${bf.id})`}
                  opacity="0.92"
                />
                {/* Decorative spot */}
                <circle cx="32" cy="42" r="3" fill="#ffffff" opacity="0.7" />
                <circle cx="36" cy="72" r="1.5" fill="#ffffff" opacity="0.6" />
              </g>

              {/* Right Wing Group */}
              <g 
                className="animate-flap-right"
                style={{ animationDuration: `${bf.flapSpeed}s` }}
              >
                <path
                  d="M50 50 C80 10, 95 40, 50 60 C70 80, 85 100, 50 80 Z"
                  fill={`url(#right-wing-${bf.id})`}
                  opacity="0.92"
                />
                {/* Decorative spot */}
                <circle cx="68" cy="42" r="3" fill="#ffffff" opacity="0.7" />
                <circle cx="64" cy="72" r="1.5" fill="#ffffff" opacity="0.6" />
              </g>

              {/* Butterfly Body */}
              <ellipse cx="50" cy="55" rx="2.5" ry="16" fill={colorSet.accent} />
              {/* Head */}
              <circle cx="50" cy="35" r="3.5" fill={colorSet.accent} />
              {/* Antennae */}
              <path
                d="M48 33 Q42 22 36 24"
                stroke={colorSet.accent}
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M52 33 Q58 22 64 24"
                stroke={colorSet.accent}
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
