/**
 * React Bits-inspired ElectricBorder wrapper.
 * Creates an animated high-voltage cyan/amber electrical trace border around flagship cards.
 */
export default function ElectricBorder({
  children,
  className = '',
  innerClassName = '',
  variant = 'cyan',
}) {
  const gradient =
    variant === 'amber'
      ? 'conic-gradient(from 0deg, transparent 0deg, #FFB020 55deg, #00E5FF 110deg, transparent 160deg, transparent 360deg)'
      : 'conic-gradient(from 0deg, transparent 0deg, #00E5FF 60deg, #00FF94 115deg, transparent 170deg, transparent 360deg)';

  return (
    <div className={`relative rounded-2xl p-[1.5px] overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="electric-conic pointer-events-none absolute -inset-[100%] opacity-90"
        style={{ background: gradient }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-30 blur-md"
        style={{
          background:
            variant === 'amber'
              ? 'linear-gradient(135deg, rgba(255,176,32,0.35), rgba(0,229,255,0.2))'
              : 'linear-gradient(135deg, rgba(0,229,255,0.35), rgba(0,255,148,0.2))',
        }}
      />
      <div className={`relative z-10 h-full rounded-[15px] bg-[#0A111C] ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
