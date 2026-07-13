import React from 'react';
import { motion } from 'framer-motion';

export default function RiskMeter({ value = 50, size = 220 }) {
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // half circle
  const pct = Math.min(Math.max(value, 0), 100) / 100;
  const offset = circumference * (1 - pct);

  let riskLabel = 'Low Risk';
  let color = 'var(--success)';
  if (value > 66) { riskLabel = 'High Risk'; color = 'var(--danger)'; }
  else if (value > 33) { riskLabel = 'Moderate Risk'; color = 'var(--warning)'; }

  return (
    <div className="d-flex flex-column align-items-center">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke="rgba(15,23,42,0.07)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <motion.path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="text-center mt-2">
        <div className="font-display fw-bold" style={{ fontSize: '1.9rem', color }}>{value}%</div>
        <span className={`pill-badge ${value > 66 ? 'pill-danger' : value > 33 ? 'pill-warning' : 'pill-success'}`}>{riskLabel}</span>
      </div>
    </div>
  );
}
