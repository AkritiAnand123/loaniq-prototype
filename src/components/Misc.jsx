import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Inbox, X, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export function AIInsightCard({ title, detail, impact, tone = 'info', delay = 0 }) {
  const toneMap = {
    success: { badge: 'pill-success' },
    warning: { badge: 'pill-warning' },
    info: { badge: 'pill-info' },
  };
  return (
    <motion.div
      className="glass-card p-3 p-md-4 d-flex gap-3"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay }}
    >
      <div className="kpi-icon flex-shrink-0" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
        <Sparkles size={18} />
      </div>
      <div className="flex-grow-1">
        <div className="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <h6 className="fw-semibold mb-1">{title}</h6>
          {impact && <span className={`pill-badge ${toneMap[tone].badge}`}>{impact}</span>}
        </div>
        <p className="text-ink-soft mb-0" style={{ fontSize: '0.88rem' }}>{detail}</p>
      </div>
    </motion.div>
  );
}

export function EmptyState({ icon: Icon = Inbox, title, message, action }) {
  return (
    <div className="text-center py-5">
      <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(37,99,235,0.08)', color: 'var(--primary)' }}>
        <Icon size={28} />
      </div>
      <h6 className="fw-semibold mb-1">{title}</h6>
      <p className="text-ink-faint mb-3" style={{ fontSize: '0.88rem' }}>{message}</p>
      {action}
    </div>
  );
}

export function Skeleton({ width = '100%', height = 16, radius = 10, className = '' }) {
  return <div className={`skeleton ${className}`} style={{ width, height, borderRadius: radius }} />;
}

export function ToastStack({ toasts, onDismiss }) {
  const iconMap = { success: CheckCircle2, warning: AlertTriangle, info: Info };
  const colorMap = { success: 'var(--success)', warning: 'var(--warning)', info: 'var(--primary)' };
  return (
    <div className="toast-stack">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = iconMap[t.type] || Info;
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              className="glass-card d-flex align-items-center gap-2 px-3 py-2"
              style={{ minWidth: 260 }}
            >
              <Icon size={18} color={colorMap[t.type]} />
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }} className="flex-grow-1">{t.message}</span>
              <button className="btn btn-sm p-0 text-ink-faint" onClick={() => onDismiss(t.id)}>
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function LoanCard({ lender, rate, tenure, emi, processingFee, badge, delay = 0, highlight }) {
  return (
    <motion.div
      className={`glass-card p-4 h-100 position-relative ${highlight ? 'border-0' : ''}`}
      style={highlight ? { boxShadow: '0 0 0 2px var(--primary), var(--shadow-lg)' } : undefined}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
    >
      {badge && <span className="pill-badge pill-primary position-absolute" style={{ top: 16, right: 16 }}>{badge}</span>}
      <h6 className="text-ink-faint mb-1" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{lender}</h6>
      <div className="font-display fw-bold mb-3" style={{ fontSize: '1.6rem' }}>{rate} <span className="text-ink-faint" style={{ fontSize: '0.9rem', fontWeight: 500 }}>p.a.</span></div>
      <div className="d-flex flex-column gap-2" style={{ fontSize: '0.86rem' }}>
        <div className="d-flex justify-content-between"><span className="text-ink-soft">Tenure</span><span className="fw-semibold">{tenure}</span></div>
        <div className="d-flex justify-content-between"><span className="text-ink-soft">Monthly EMI</span><span className="fw-semibold">₹{emi.toLocaleString('en-IN')}</span></div>
        <div className="d-flex justify-content-between"><span className="text-ink-soft">Processing Fee</span><span className="fw-semibold">{processingFee}</span></div>
      </div>
      <button className="btn btn-gradient w-100 mt-4">Select Lender</button>
    </motion.div>
  );
}
