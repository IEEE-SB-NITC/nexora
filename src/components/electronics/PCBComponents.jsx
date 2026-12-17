import { useEffect, useRef, useState } from 'react';
import SpotlightCard from '../reactbits/SpotlightCard';

const ACCENT_MAP = {
  cyan: {
    border: 'border-[#00E5FF]/30',
    badgeBg: 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30',
    dot: 'bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]',
    spotlight: 'rgba(0, 229, 255, 0.16)',
    pin: 'bg-[#00E5FF]/60',
  },
  amber: {
    border: 'border-[#FFB020]/30',
    badgeBg: 'bg-[#FFB020]/10 text-[#FFB020] border-[#FFB020]/30',
    dot: 'bg-[#FFB020] shadow-[0_0_10px_#FFB020]',
    spotlight: 'rgba(255, 176, 32, 0.16)',
    pin: 'bg-[#FFB020]/60',
  },
  emerald: {
    border: 'border-[#00FF94]/30',
    badgeBg: 'bg-[#00FF94]/10 text-[#00FF94] border-[#00FF94]/30',
    dot: 'bg-[#00FF94] shadow-[0_0_10px_#00FF94]',
    spotlight: 'rgba(0, 255, 148, 0.15)',
    pin: 'bg-[#00FF94]/60',
  },
};

export function LedIndicator({ label, color = 'green', pulse = true, className = '' }) {
  const dotColor =
    color === 'amber'
      ? 'bg-[#FFB020] shadow-[0_0_8px_#FFB020]'
      : color === 'cyan'
        ? 'bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]'
        : 'bg-[#00FF94] shadow-[0_0_8px_#00FF94]';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#1C2A3E] bg-[#0B121D]/90 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#B6C8DF] ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${dotColor}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      {label}
    </span>
  );
}

export function PCBTraceDivider({ label = 'TRACE_BUS // 5V_LOGIC', className = '' }) {
  return (
    <div className={`relative my-10 flex items-center gap-3 ${className}`}>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border border-[#00E5FF]/70 bg-[#070B12]" />
        <span className="h-[2px] w-6 bg-gradient-to-r from-[#00E5FF]/70 to-[#1C2A3E]" />
      </div>
      <div className="relative h-[1px] flex-1 bg-[#1C2A3E] overflow-hidden">
        <div className="osc-scan absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
      </div>
      {label && (
        <span className="shrink-0 rounded border border-[#1C2A3E] bg-[#0B121D] px-2.5 py-0.5 font-mono-tech text-[10px] tracking-widest text-[#6E86A3]">
          {label}
        </span>
      )}
      <div className="relative h-[1px] flex-1 bg-[#1C2A3E] overflow-hidden">
        <div className="osc-scan absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FFB020] to-transparent" />
      </div>
      <div className="flex items-center gap-1.5">
        <span className="h-[2px] w-6 bg-gradient-to-l from-[#FFB020]/70 to-[#1C2A3E]" />
        <span className="h-2.5 w-2.5 rounded-full border border-[#FFB020]/70 bg-[#070B12]" />
      </div>
    </div>
  );
}

export function PCBImageFrame({
  src,
  alt,
  camLabel,
  aspectClass = 'aspect-[16/10]',
  className = '',
}) {
  return (
    <div
      className={`group relative w-full overflow-hidden rounded-lg border border-[#1C2A3E] bg-[#05080F] ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/25 to-transparent"
      />
      {/* Corner optical brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#00E5FF]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#00E5FF]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#FFB020]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#FFB020]/70"
      />
      {camLabel && (
        <span className="pointer-events-none absolute bottom-2.5 left-3 rounded border border-[#1C2A3E] bg-[#070B12]/85 px-2 py-0.5 font-mono-tech text-[10px] tracking-wider text-[#00E5FF] backdrop-blur-sm">
          {camLabel}
        </span>
      )}
    </div>
  );
}

export function ICChipCard({
  code,
  accent = 'cyan',
  children,
  className = '',
  showPins = true,
  image,
  imageAlt = '',
  camLabel,
}) {
  const palette = ACCENT_MAP[accent] || ACCENT_MAP.cyan;

  return (
    <div className={`relative pt-2 pb-2 ${className}`}>
      {showPins && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-6 right-6 flex justify-between px-2"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-1.5 rounded-t-sm ${palette.pin} opacity-50`}
            />
          ))}
        </div>
      )}

      <SpotlightCard
        spotlightColor={palette.spotlight}
        className={`h-full p-4 sm:p-5 ${palette.border}`}
      >
        {/* PCB corner solder pads */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 h-1.5 w-1.5 rounded-full border border-[#324866] bg-[#070B12]"
        />
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full border border-[#324866] bg-[#070B12]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full border border-[#324866] bg-[#070B12]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-full border border-[#324866] bg-[#070B12]"
        />

        {code && (
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono-tech text-[11px] font-semibold tracking-wider ${palette.badgeBg}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${palette.dot}`} />
              {code}
            </span>
          </div>
        )}

        {image && (
          <PCBImageFrame
            src={image}
            alt={imageAlt}
            camLabel={camLabel}
            className="mb-4"
          />
        )}

        {children}
      </SpotlightCard>

      {showPins && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-6 right-6 flex justify-between px-2"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-1.5 rounded-b-sm ${palette.pin} opacity-50`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function OscilloscopeWidget({ className = '' }) {
  const [mode, setMode] = useState('pwm');
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let phase = 0;

    const draw = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 340;
      const h = 104;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Oscilloscope graticule
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 26) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Center axis
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.18)';
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Primary CH1 trace (Cyan)
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#00E5FF';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00E5FF';

      for (let x = 0; x < w; x++) {
        const t = (x / w) * Math.PI * 6 + phase;
        let yVal = 0;
        if (mode === 'sine') {
          yVal = Math.sin(t) * 28;
        } else if (mode === 'square') {
          yVal = Math.sin(t) >= 0 ? 28 : -28;
        } else {
          const duty = 0.5 + 0.35 * Math.sin(t * 0.25);
          const frac = ((t / (Math.PI * 2)) % 1 + 1) % 1;
          yVal = frac < duty ? 28 : -28;
        }
        const y = h / 2 - yVal;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary CH2 carrier envelope (Copper Amber)
      ctx.beginPath();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = 'rgba(255, 176, 32, 0.78)';
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#FFB020';
      for (let x = 0; x < w; x++) {
        const t = (x / w) * Math.PI * 3 - phase * 0.6;
        const y = h / 2 - Math.cos(t) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.045;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  return (
    <div
      className={`rounded-xl border border-[#1C2A3E] bg-[#080E18]/95 p-3 sm:p-3.5 shadow-lg ${className}`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#8FA8C8]">
          <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
          <span>DSO // {mode.toUpperCase()}</span>
          <span className="text-[#FFB020]">CH2</span>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-[#1C2A3E] bg-[#060A10] p-0.5 font-mono-tech text-[10px]">
          {['pwm', 'sine', 'square'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded px-2 py-0.5 uppercase transition-colors cursor-pointer ${
                mode === m
                  ? 'bg-[#00E5FF]/20 text-[#00E5FF]'
                  : 'text-[#6E86A3] hover:text-[#E6F1FF]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-[#162336] bg-[#05080F]">
        <canvas ref={canvasRef} className="block w-full h-[104px]" />
      </div>

      <div className="mt-2 flex items-center justify-between font-mono-tech text-[10px] text-[#6E86A3]">
        <span>24.0Vpp // 50kHz</span>
        <span>IEEE IES LAB</span>
      </div>
    </div>
  );
}

export function SevenSegmentMetric({ value, label, sublabel, accent = 'cyan' }) {
  const colorClass =
    accent === 'amber'
      ? 'text-[#FFB020]'
      : accent === 'emerald'
        ? 'text-[#00FF94]'
        : 'text-[#00E5FF]';

  return (
    <div className="ic-chamfer-sm relative border border-[#1C2A3E] bg-[#0A111C]/90 px-3.5 py-3">
      <div className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${colorClass}`}>
        {value}
      </div>
      <div className="mt-0.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#E6F1FF]">
        {label}
      </div>
      {sublabel && (
        <div className="mt-0.5 font-mono-tech text-[10px] text-[#6E86A3]">{sublabel}</div>
      )}
    </div>
  );
}
