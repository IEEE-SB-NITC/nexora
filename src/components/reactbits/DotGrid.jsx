import { useEffect, useRef } from 'react';

/**
 * React Bits-inspired interactive DotGrid background.
 * Styled like a PCB solder-pad matrix that springs away from pointer/touch
 * and emits subtle electrical ripples on click.
 */
export default function DotGrid({
  dotSize = 2.2,
  gap = 28,
  baseColor = 'rgba(0, 229, 255, 0.16)',
  activeColor = 'rgba(255, 176, 32, 0.85)',
  proximity = 110,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let dots = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const shockwaves = [];

    const buildDots = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : window.innerWidth;
      const height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        maxRadius: 220,
      });
    };

    buildDots();
    window.addEventListener('resize', buildDots);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('click', handleClick);

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        shockwaves[i].radius += 6.5;
        if (shockwaves[i].radius > shockwaves[i].maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Spring return force
        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;

        let energy = 0;

        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < proximity && dist > 0.01) {
            const force = (1 - dist / proximity) * 3.2;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
            energy = Math.max(energy, 1 - dist / proximity);
          }
        }

        for (let s = 0; s < shockwaves.length; s++) {
          const sw = shockwaves[s];
          const dx = d.x - sw.x;
          const dy = d.y - sw.y;
          const dist = Math.hypot(dx, dy);
          const ringDist = Math.abs(dist - sw.radius);
          if (ringDist < 28 && dist > 0.01) {
            const push = (1 - ringDist / 28) * 3.5;
            d.vx += (dx / dist) * push;
            d.vy += (dy / dist) * push;
            energy = Math.max(energy, 1 - ringDist / 28);
          }
        }

        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        ctx.beginPath();
        const r = dotSize + energy * 1.4;
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = energy > 0.25 ? activeColor : baseColor;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildDots);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [dotSize, gap, baseColor, activeColor, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
