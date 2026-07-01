import React, { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

export interface ConfettiCanvasRef {
  triggerShower: () => void;
}

export const ConfettiCanvas = forwardRef<ConfettiCanvasRef, {}>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const colors = ["#fbcfe8", "#f472b6", "#db2777", "#fde68a", "#f59e0b", "#ccfbf1", "#2dd4bf", "#ddd6fe", "#c084fc"];

  // Resize canvas to cover screen
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Frame Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, index) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.4;
        p.wobble += p.wobbleSpeed;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.fadeSpeed;

        // Remove dead particles
        if (p.opacity <= 0 || p.y > canvas.height) {
          particlesRef.current.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.type === "heart") {
          // Draw a sweet little heart shape
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size, p.size / 3, 0, p.size);
          ctx.bezierCurveTo(p.size, p.size / 3, p.size / 2, -p.size / 2, 0, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.type === "star") {
          // Draw a simple glowing star
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * p.size, -Math.sin(((18 + i * 72) * Math.PI) / 180) * p.size);
            ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (p.size / 2), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (p.size / 2));
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Standard confetti rectangle
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        }

        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Trigger a massive burst
  const triggerShower = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const count = 75;
    const newParticles = Array.from({ length: count }).map(() => {
      const isHeart = Math.random() > 0.4;
      const size = Math.random() * 12 + 8;
      return {
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 30,
        type: isHeart ? "heart" : Math.random() > 0.5 ? "star" : "rectangle",
        size: size,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 2 + 1.5,
        speedX: Math.random() * 1.5 - 0.75,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: Math.random() * 0.05 - 0.025,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.04 + 0.02,
        opacity: 1,
        fadeSpeed: Math.random() * 0.003 + 0.002,
      };
    });

    particlesRef.current = [...particlesRef.current, ...newParticles];
  };

  useImperativeHandle(ref, () => ({
    triggerShower,
  }));

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 40 }}
    />
  );
});

ConfettiCanvas.displayName = "ConfettiCanvas";
