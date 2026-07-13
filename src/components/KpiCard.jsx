import React from 'react';
import { motion } from 'framer-motion';

export function KpiCard({ icon: Icon, label, value, sub, color = 'var(--primary)', tint = 'rgba(37,99,235,0.1)', delay = 0 }) {
  return (
    <motion.div
      className="kpi-card d-flex align-items-center gap-3 h-100"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -3 }}
    >
      <div className="kpi-icon" style={{ background: tint, color }}>
        <Icon size={20} />
      </div>
      <div className="flex-grow-1">
        <div className="text-ink-faint" style={{ fontSize: '0.78rem', fontWeight: 600 }}>{label}</div>
        <div className="font-display fw-bold" style={{ fontSize: '1.3rem', lineHeight: 1.2 }}>{value}</div>
        {sub && <div className="text-ink-faint" style={{ fontSize: '0.75rem' }}>{sub}</div>}
      </div>
    </motion.div>
  );
}

export function ProgressBar({ value, max = 100, color, label, showValue = true }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="mb-1">
      {label && (
        <div className="d-flex justify-content-between mb-1">
          <span style={{ fontSize: '0.82rem', fontWeight: 600 }} className="text-ink-soft">{label}</span>
          {showValue && <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{value}{max === 100 ? '%' : ''}</span>}
        </div>
      )}
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          style={color ? { background: color } : undefined}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
