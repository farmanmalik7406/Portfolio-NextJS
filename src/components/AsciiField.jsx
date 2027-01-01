import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const RAMP = '  ·:-=+*';

function buildAsciiFrame(timeSec, cols, rows, seedOffset) {
  let out = '';
  const last = RAMP.length - 1;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const v =
        Math.sin(x * 0.24 + timeSec * 0.9 + seedOffset) +
        Math.sin(y * 0.42 - timeSec * 0.65) +
        Math.sin((x + y * 1.4) * 0.16 + timeSec * 0.45);
      const lum = Math.max(0, Math.min(1, (v + 3) / 6));
      const idx = Math.round(Math.pow(lum, 1.35) * last);
      out += RAMP[idx];
    }
    if (y < rows - 1) out += '\n';
  }
  return out;
}

function AsciiField({
  cols = 54,
  rows = 18,
  fps = 14,
  seedOffset = 0,
  paused = false,
  className = '',
}) {
  const preRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const node = preRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = preRef.current;
    if (!node) return undefined;

    if (reducedMotion || paused || !isVisible) {
      node.textContent = buildAsciiFrame(1.4, cols, rows, seedOffset);
      return undefined;
    }

    let rafId = 0;
    let lastDraw = 0;
    const minInterval = 1000 / fps;
    const startTime = performance.now();

    const tick = (now) => {
      if (now - lastDraw >= minInterval) {
        lastDraw = now;
        const elapsedSec = (now - startTime) * 0.001 + 1.4;
        node.textContent = buildAsciiFrame(elapsedSec, cols, rows, seedOffset);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    node.textContent = buildAsciiFrame(1.4, cols, rows, seedOffset);
    rafId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(rafId);
  }, [cols, fps, isVisible, paused, reducedMotion, rows, seedOffset]);

  return (
    <pre
      ref={preRef}
      className={`ascii-field ${className}`.trim()}
      aria-hidden="true"
    />
  );
}

export default AsciiField;
