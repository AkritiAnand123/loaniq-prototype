import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, User, Mail, Phone, Lock, Sparkles, BadgeCheck } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="row g-0" style={{ minHeight: '100vh' }}>
      <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center auth-illustration-side position-relative">
        <div className="floating-orb" style={{ width: 300, height: 300, background: '#fff', top: -60, right: -60, opacity: 0.15 }} />
        <div className="floating-orb" style={{ width: 220, height: 220, background: '#fff', bottom: -40, left: -40, opacity: 0.12 }} />
        <motion.div className="position-relative text-white text-center px-5" style={{ maxWidth: 460 }}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <div className="glass-card p-4 mb-4 text-start" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <Sparkles size={20} />
              <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>Free AI eligibility check</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <BadgeCheck size={20} />
              <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>No impact on credit bureau score</span>
            </div>
          </div>
          <h3 className="font-display fw-bold">Join 4.2L+ borrowers who check before they apply</h3>
          <p style={{ opacity: 0.9 }}>Create your account and get your Financial Health Score in under 3 minutes.</p>
        </motion.div>
      </div>

      <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5" style={{ background: 'var(--bg)' }}>
        <motion.div style={{ maxWidth: 420, width: '100%' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link to="/" className="d-flex align-items-center gap-2 fw-bold font-display mb-5 text-decoration-none text-reset">
            <span className="brand-mark"><Zap size={18} /></span> LoanIQ
          </Link>
          <h2 className="font-display fw-bold mb-1">Create your account</h2>
          <p className="text-ink-soft mb-4">Start your free financial health assessment.</p>

          <form onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Full name</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><User size={16} className="text-ink-faint" /></span>
                <input className="form-control border-start-0" placeholder="Ananya Sharma" required />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Email address</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><Mail size={16} className="text-ink-faint" /></span>
                <input type="email" className="form-control border-start-0" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Phone number</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><Phone size={16} className="text-ink-faint" /></span>
                <input className="form-control border-start-0" placeholder="+91 98765 43210" required />
              </div>
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><Lock size={16} className="text-ink-faint" /></span>
                <input type="password" className="form-control border-start-0" placeholder="Create a strong password" required />
              </div>
            </div>
            <div className="form-check mb-4">
              <input className="form-check-input" type="checkbox" id="terms" required />
              <label className="form-check-label text-ink-soft" htmlFor="terms" style={{ fontSize: '0.82rem' }}>
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>
            <button type="submit" className="btn btn-gradient w-100 mb-3">Create Account</button>
            <p className="text-center text-ink-soft mb-0" style={{ fontSize: '0.88rem' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Log in</Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
