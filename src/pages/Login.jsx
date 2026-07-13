import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Mail, Lock, Eye, EyeOff, ShieldCheck, TrendingUp } from 'lucide-react';

export default function Login() {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="row g-0" style={{ minHeight: '100vh' }}>
      <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5" style={{ background: 'var(--bg)' }}>
        <motion.div style={{ maxWidth: 400, width: '100%' }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link to="/" className="d-flex align-items-center gap-2 fw-bold font-display mb-5 text-decoration-none text-reset">
            <span className="brand-mark"><Zap size={18} /></span> LoanIQ
          </Link>
          <h2 className="font-display fw-bold mb-1">Welcome back</h2>
          <p className="text-ink-soft mb-4">Log in to view your latest financial health score.</p>

          <form onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Email address</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><Mail size={16} className="text-ink-faint" /></span>
                <input type="email" className="form-control border-start-0" placeholder="you@example.com" defaultValue="ananya.sharma@gmail.com" required style={{ borderRadius: '0 12px 12px 0' }} />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold" style={{ fontSize: '0.85rem' }}>Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><Lock size={16} className="text-ink-faint" /></span>
                <input type={showPass ? 'text' : 'password'} className="form-control border-start-0 border-end-0" placeholder="••••••••" defaultValue="password123" required />
                <span className="input-group-text bg-white border-start-0" role="button" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} className="text-ink-faint" /> : <Eye size={16} className="text-ink-faint" />}
                </span>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="remember" defaultChecked />
                <label className="form-check-label text-ink-soft" htmlFor="remember" style={{ fontSize: '0.85rem' }}>Remember me</label>
              </div>
              <a href="#" className="text-decoration-none" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-gradient w-100 mb-3">Log In</button>
            <p className="text-center text-ink-soft mb-0" style={{ fontSize: '0.88rem' }}>
              Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create one</Link>
            </p>
          </form>
        </motion.div>
      </div>

      <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center auth-illustration-side position-relative">
        <div className="floating-orb" style={{ width: 300, height: 300, background: '#fff', top: -60, left: -60, opacity: 0.15 }} />
        <div className="floating-orb" style={{ width: 220, height: 220, background: '#fff', bottom: -40, right: -40, opacity: 0.12 }} />
        <motion.div className="position-relative text-white text-center px-5" style={{ maxWidth: 460 }}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <div className="glass-card p-4 mb-4 text-start" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <ShieldCheck size={20} />
              <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>Bank-grade security</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <TrendingUp size={20} />
              <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>92% approval prediction accuracy</span>
            </div>
          </div>
          <h3 className="font-display fw-bold">Financial clarity, one login away</h3>
          <p style={{ opacity: 0.9 }}>Track your score, monitor eligibility and get personalized AI guidance every time you sign in.</p>
        </motion.div>
      </div>
    </div>
  );
}
