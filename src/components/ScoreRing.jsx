import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

/**
 * Signature "Trust Ring" — a consistent circular progress motif used across
 * every score surface in the product (Financial Health, Accountability,
 * Alt Credit, Approval Probability) so a user learns to read one shape
 * everywhere instead of a different chart per page.
 */
export default function ScoreRing({
  value,
  max = 100,
  size = 160,
  strokeWidth = 12,
  label = 'Score',
  color = 'var(--primary)',
  gradientId,
  suffix = '',
  valueFontSize,
}) {
  const [display, setDisplay] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const offset = circumference * (1 - pct);
  const gid = gradientId || `ring-grad-${label.replace(/\s+/g, '')}`;

  useEffect(() => {
    let frame;
    const duration = 1100;
    const start = performance.now();
    const animate = (t) => {
      const progress = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="trust-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="60%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(15,23,42,0.07)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="trust-ring-value">
        <span className="trust-ring-number" style={{ fontSize: valueFontSize || size * 0.24, color: 'var(--ink)' }}>
          {display}{suffix}
        </span>
        <span className="trust-ring-label">{label}</span>
      </div>
    </div>
  );
}
