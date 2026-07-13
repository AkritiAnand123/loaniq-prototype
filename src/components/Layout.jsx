import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, UploadCloud, FileCheck2, MessageCircleMore } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="pt-5 pb-4" style={{ background: '#0B1220', color: 'rgba(255,255,255,0.7)' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 fw-bold font-display text-white mb-3">
              <span className="brand-mark"><Zap size={18} /></span>
              LoanIQ
            </div>
            <p style={{ fontSize: '0.88rem' }}>AI-powered loan eligibility and financial responsibility platform, built to make fair credit accessible to every Indian.</p>
          </div>
          <div className="col-6 col-md-2">
            <h6 className="text-white fw-semibold mb-3" style={{ fontSize: '0.85rem' }}>Product</h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.85rem' }}>
              <li><Link to="/dashboard" className="text-decoration-none text-reset">Dashboard</Link></li>
              <li><Link to="/loan-eligibility" className="text-decoration-none text-reset">Loan Eligibility</Link></li>
              <li><Link to="/ai-advisor" className="text-decoration-none text-reset">AI Advisor</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-2">
            <h6 className="text-white fw-semibold mb-3" style={{ fontSize: '0.85rem' }}>Company</h6>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.85rem' }}>
              <li><a href="/#" className="text-decoration-none text-reset">About</a></li>
              <li><a href="/#" className="text-decoration-none text-reset">Careers</a></li>
              <li><a href="/#" className="text-decoration-none text-reset">Contact</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="text-white fw-semibold mb-3" style={{ fontSize: '0.85rem' }}>Trust & Compliance</h6>
            <p style={{ fontSize: '0.82rem' }}>RBI Account Aggregator framework compliant. Bank-grade AES-256 encryption. Your data is never sold.</p>
          </div>
        </div>
        <hr style={{ borderColor: 'rgba(255,255,255,0.12)' }} className="my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2" style={{ fontSize: '0.8rem' }}>
          <span>© 2026 LoanIQ Technologies Pvt Ltd. Built for national fintech hackathon.</span>
          <span>Made in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}

export function Stepper({ steps, current }) {
  return (
    <div className="d-flex justify-content-between position-relative mb-4" style={{ maxWidth: 560 }}>
      <div className="timeline-line" />
      {steps.map((s, i) => (
        <div key={s} className="d-flex flex-column align-items-center" style={{ flex: 1 }}>
          <div className={`timeline-dot ${i <= current ? 'done' : ''}`} style={{ width: 40, height: 40, fontSize: '0.85rem' }}>
            {i < current ? <FileCheck2 size={16} /> : i + 1}
          </div>
          <span className="text-ink-faint text-center mt-2" style={{ fontSize: '0.72rem', fontWeight: 600, maxWidth: 90 }}>{s}</span>
        </div>
      ))}
    </div>
  );
}

export function TimelineHorizontal({ items }) {
  return (
    <div className="d-flex justify-content-between position-relative flex-wrap gap-4 gap-lg-0">
      <div className="timeline-line d-none d-lg-block" />
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          className="d-flex flex-column align-items-center text-center"
          style={{ flex: '1 1 200px', maxWidth: 220 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.12 }}
        >
          <div className="timeline-dot done mb-3">{i + 1}</div>
          <h6 className="fw-semibold">{it.title}</h6>
          <p className="text-ink-soft" style={{ fontSize: '0.85rem' }}>{it.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function UploadArea({ onFile }) {
  const [drag, setDrag] = useState(false);
  const [fileName, setFileName] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (f) { setFileName(f.name); onFile && onFile(f); }
  };

  return (
    <label
      className={`upload-dropzone d-flex flex-column align-items-center justify-content-center text-center p-5 w-100 ${drag ? 'drag-active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
    >
      <input type="file" className="d-none" onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) { setFileName(f.name); onFile && onFile(f); }
      }} />
      <div className="kpi-icon mb-3" style={{ width: 56, height: 56, background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
        <UploadCloud size={26} />
      </div>
      <h6 className="fw-semibold mb-1">{fileName ? fileName : 'Drag & drop your bank statement'}</h6>
      <p className="text-ink-faint mb-0" style={{ fontSize: '0.82rem' }}>PDF or CSV, up to 10MB — or click to browse</p>
    </label>
  );
}

export function FAB({ onClick }) {
  return (
    <motion.button
      className="btn btn-gradient rounded-circle d-flex align-items-center justify-content-center"
      style={{ width: 58, height: 58, position: 'fixed', bottom: 28, right: 28, zIndex: 1050 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-label="Ask AI Advisor"
    >
      <MessageCircleMore size={24} />
    </motion.button>
  );
}
