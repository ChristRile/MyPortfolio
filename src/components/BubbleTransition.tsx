import { useEffect, useRef } from "react";
import type { Channel } from "../types/portfolio";

const FRAME_MS = 100;
const FRAME_COUNT = 12;

// Paint one iridescent bubble, then reuse it at different sizes on each frame.
function makeBubble() {
  const image = document.createElement("canvas");
  image.width = image.height = 192;
  const ctx = image.getContext("2d");
  if (!ctx) return null;
  ctx.translate(96, 96);

  const glass = ctx.createRadialGradient(0, 0, 12, 0, 0, 90);
  glass.addColorStop(0, "#b5fbff22");
  glass.addColorStop(0.65, "#4aa9ed44");
  glass.addColorStop(0.9, "#66eaffaa");
  glass.addColorStop(1, "#e2ffff");
  ctx.beginPath();
  ctx.arc(0, 0, 90, 0, Math.PI * 2);
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = "#eaffff";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineCap = "round";
  const shine = (
    radius: number,
    from: number,
    to: number,
    width: number,
    color: string,
  ) => {
    ctx.beginPath();
    ctx.arc(0, 0, radius, from, to);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  shine(77, 3.7, 5.2, 16, "#ffaee3cc");
  shine(78, 0.25, 1.5, 13, "#fff29bbd");
  shine(81, 1.75, 2.7, 7, "#ae89f8bf");
  shine(73, 3.9, 4.45, 10, "white");
  shine(72, 4.7, 4.72, 9, "white");
  shine(83, 0.64, 1.15, 5, "white");
  return image;
}

interface Bubble {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
}

interface BubbleTransitionProps {
  destination: Channel;
  onReveal: (channel: Channel) => void;
  onFinish: (channel: null) => void;
}

export function BubbleTransition({
  destination,
  onReveal,
  onFinish,
}: BubbleTransitionProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    const image = makeBubble();
    if (!ctx || !image) {
      onReveal(destination);
      onFinish(null);
      return;
    }

    const scale = Math.min(window.devicePixelRatio, 1.5);
    const width = (surface.width = Math.round(surface.clientWidth * scale));
    const height = (surface.height = Math.round(surface.clientHeight * scale));
    const wash = ctx.createLinearGradient(0, 0, 0, height);
    wash.addColorStop(0, "#91efff");
    wash.addColorStop(1, "#139ada");

    // Distribute the bubbles by their position at the midpoint of the wipe.
    const step = Math.max(width, height, 1) / 12;
    const bubbles: Bubble[] = [];
    for (let y = -step; y < height + step; y += step) {
      for (let x = -step; x < width + step; x += step) {
        const size = (0.35 + Math.random() * 1.65) * step;
        bubbles.push({
          x: x + Math.random() * step,
          y: y + Math.random() * step,
          size,
          speed: 1 + (size / step) * 0.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
    bubbles.sort((a, b) => a.size - b.size);
    const start = performance.now();
    let lastStep = -1;
    let frame: number;

    const draw = (now: number) => {
      // Hold each drawing for 100 ms, even on a high-refresh display.
      const stepIndex = Math.floor((now - start) / FRAME_MS);
      if (stepIndex <= lastStep) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const progress = stepIndex / FRAME_COUNT;
      if (lastStep < FRAME_COUNT / 2 && progress >= 0.5) onReveal(destination);
      lastStep = stepIndex;
      if (progress >= 1) {
        onFinish(null);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      // Briefly obscure the channel swap while keeping the leading bubbles clear.
      ctx.globalAlpha = Math.max(0, 1 - Math.abs(progress - 0.5) * 5);
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      for (const bubble of bubbles) {
        const { size, phase, speed } = bubble;
        const y = bubble.y + (0.5 - progress) * (height + 2 * step) * 2 * speed;
        if (y < -size || y > height + size) continue;
        const wobble = Math.sin(progress * 9 + phase);
        const x = bubble.x + wobble * size * 0.22;
        ctx.drawImage(
          image,
          x - size / 2,
          y - size / 2,
          size,
          size * (1 + 0.05 * wobble),
        );
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [destination, onReveal, onFinish]);

  return (
    <canvas className="bubble-transition" ref={canvas} aria-hidden="true" />
  );
}
