import { useEffect, useRef, useState } from 'react';

const GLYPHS = '01#@$%&*+=-<>[]{}XYZNEXORA';

/**
 * React Bits-inspired DecryptedText component.
 * Cycles through electronic/hex glyphs before locking into the readable string.
 */
export default function DecryptedText({
  text,
  speed = 32,
  className = '',
  triggerOnHover = false,
}) {
  const [display, setDisplay] = useState(text);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const timerRef = useRef(null);

  const runDecrypt = () => {
    clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.65;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          runDecrypt();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      ref={ref}
      onMouseEnter={triggerOnHover ? runDecrypt : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
