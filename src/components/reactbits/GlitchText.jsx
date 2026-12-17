/**
 * React Bits-inspired GlitchText component.
 * Renders subtle RGB/phosphor signal separation on hero titles.
 */
export default function GlitchText({ text, className = '' }) {
  return (
    <span className={`relative inline-block select-none ${className}`}>
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden="true"
        className="glitch-layer-1 pointer-events-none absolute inset-0 z-0 text-[#00E5FF] opacity-75"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="glitch-layer-2 pointer-events-none absolute inset-0 z-0 text-[#FFB020] opacity-70"
      >
        {text}
      </span>
    </span>
  );
}
