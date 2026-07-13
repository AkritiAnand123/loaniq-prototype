import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck, TrendingUp, Fingerprint, Sparkles, ArrowRight, ChevronDown,
  Landmark, HeartPulse, Target, Users, BadgeCheck, Clock,
} from 'lucide-react';
import NavbarPublic from '../components/NavbarPublic';
import { Footer, TimelineHorizontal } from '../components/Layout';
import ScoreRing from '../components/ScoreRing';
import { testimonials, faqs } from '../data/mockData';

const features = [
  { icon: HeartPulse, title: 'Financial Health Analyzer', desc: 'A single score built from income, expenses, savings and EMIs — updated in real time.', color: '#2563EB' },
  { icon: Landmark, title: 'Instant Loan Eligibility', desc: 'Know your affordable EMI, maximum loan and approval odds before you ever apply.', color: '#06B6D4' },
  { icon: ShieldCheck, title: 'Accountability Score', desc: 'A transparent responsibility meter built from your repayment and bill-paying discipline.', color: '#22C55E' },
  { icon: Fingerprint, title: 'Alternative Credit Score', desc: 'UPI activity and utility payments build credit history — even with no formal credit file.', color: '#8B5CF6' },
  { icon: Sparkles, title: 'AI Loan Advisor', desc: 'A conversational advisor that explains your score and recommends the right loan product.', color: '#F59E0B' },
  { icon: Target, title: 'Goal-Based Verification', desc: 'Loans mapped to real intent — education, medical, business, agriculture and more.', color: '#EF4444' },
];

const stats = [
  { value: '4.2L+', label: 'Eligibility Checks Run' },
  { value: '92%', label: 'Approval Prediction Accuracy' },
  { value: '₹850Cr+', label: 'Loans Facilitated' },
  { value: '3 min', label: 'Average Assessment Time' },
];

const howItWorks = [
  { title: 'Connect & Share', desc: 'Securely link your bank statement or UPI history via Account Aggregator.' },
  { title: 'AI Analysis', desc: 'Our models compute your Financial Health, Accountability and Alt Credit scores.' },
  { title: 'See Eligibility', desc: 'Instantly view affordable EMI, max loan amount and approval probability.' },
  { title: 'Apply with Confidence', desc: 'Compare lenders and apply knowing exactly where you stand.' },
];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="app-shell position-relative" style={{ overflowX: 'hidden' }}>
      <NavbarPublic />

      {/* HERO */}
      <section className="position-relative" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
        <div className="floating-orb" style={{ width: 420, height: 420, background: '#2563EB', top: -120, right: -100 }} />
        <div className="floating-orb" style={{ width: 300, height: 300, background: '#06B6D4', top: 260, left: -120 }} />
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <motion.span className="eyebrow d-inline-block mb-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                AI-Powered Financial Responsibility
              </motion.span>
              <motion.h1
                className="font-display fw-bold mb-3"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', lineHeight: 1.12 }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Know your loan eligibility <span className="text-gradient">before you apply.</span>
              </motion.h1>
              <motion.p
                className="text-ink-soft mb-4"
                style={{ fontSize: '1.08rem', maxWidth: 520 }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                LoanIQ turns your income, spending and repayment behaviour into a clear,
                explainable picture of your financial health — so you borrow the right
                amount, at the right time, with confidence.
              </motion.p>
              <motion.div
                className="d-flex gap-3 flex-wrap"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Link to="/register" className="btn btn-gradient d-inline-flex align-items-center gap-2">
                  Check Eligibility <ArrowRight size={17} />
                </Link>
                <a href="#how-it-works" className="btn btn-outline-brand">See How It Works</a>
              </motion.div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <div className="d-flex">
                  {['AS', 'RV', 'PN', 'KI'].map((i, idx) => (
                    <div key={i} className="d-flex align-items-center justify-content-center fw-bold text-white" style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--gradient-primary)', fontSize: '0.7rem', marginLeft: idx ? -10 : 0, border: '2px solid white' }}>{i}</div>
                  ))}
                </div>
                <span className="text-ink-soft" style={{ fontSize: '0.85rem' }}>Trusted by 4.2L+ users across India</span>
              </div>
            </div>

            <div className="col-lg-6">
              <motion.div
                className="glass-panel p-4 p-md-5 position-relative"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <div className="text-ink-faint" style={{ fontSize: '0.78rem', fontWeight: 600 }}>YOUR FINANCIAL HEALTH SCORE</div>
                    <div className="fw-semibold" style={{ fontSize: '1.1rem' }}>Ananya Sharma</div>
                  </div>
                  <span className="pill-badge pill-success"><BadgeCheck size={13} /> Eligible</span>
                </div>
                <div className="d-flex justify-content-center mb-4">
                  <ScoreRing value={78} label="Health Score" size={180} />
                </div>
                <div className="row g-3">
                  <div className="col-6">
                    <div className="surface-card p-3 text-center">
                      <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Max Loan</div>
                      <div className="fw-bold font-display">₹6.2L</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="surface-card p-3 text-center">
                      <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Approval Odds</div>
                      <div className="fw-bold font-display" style={{ color: 'var(--success)' }}>87%</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-4 border-top border-bottom" style={{ borderColor: 'var(--border)' }}>
        <div className="container">
          <div className="row g-4 text-center">
            {stats.map((s, i) => (
              <motion.div className="col-6 col-md-3" key={s.label}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="font-display fw-bold text-gradient" style={{ fontSize: '2rem' }}>{s.value}</div>
                <div className="text-ink-soft" style={{ fontSize: '0.85rem' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section-pad">
        <div className="container">
          <div className="text-center mb-5" style={{ maxWidth: 640, margin: '0 auto' }}>
            <span className="eyebrow">What You Get</span>
            <h2 className="font-display fw-bold mt-2">Every score that matters, in one platform</h2>
            <p className="text-ink-soft">Six connected engines work together to give lenders — and you — a complete, fair picture.</p>
          </div>
          <div className="row g-4">
            {features.map((f, i) => (
              <div className="col-md-6 col-lg-4" key={f.title}>
                <motion.div
                  className="glass-card p-4 h-100"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                >
                  <div className="kpi-icon mb-3" style={{ background: `${f.color}1a`, color: f.color, width: 50, height: 50 }}>
                    <f.icon size={22} />
                  </div>
                  <h5 className="fw-semibold mb-2">{f.title}</h5>
                  <p className="text-ink-soft mb-0" style={{ fontSize: '0.9rem' }}>{f.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-pad" style={{ background: 'var(--gradient-soft)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">The Process</span>
            <h2 className="font-display fw-bold mt-2">From bank statement to decision in 4 steps</h2>
          </div>
          <TimelineHorizontal items={howItWorks} />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="eyebrow">Real Stories</span>
            <h2 className="font-display fw-bold mt-2">Borrowers who found their fair score</h2>
          </div>
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div className="col-md-4" key={t.name}>
                <motion.div className="glass-card p-4 h-100"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                  <div className="d-flex gap-1 mb-3" style={{ color: 'var(--warning)' }}>{'★★★★★'}</div>
                  <p className="text-ink-soft mb-4" style={{ fontSize: '0.92rem' }}>"{t.quote}"</p>
                  <div className="d-flex align-items-center gap-2">
                    <div className="d-flex align-items-center justify-content-center fw-bold text-white" style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--gradient-primary)', fontSize: '0.75rem' }}>
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ fontSize: '0.88rem' }}>{t.name}</div>
                      <div className="text-ink-faint" style={{ fontSize: '0.76rem' }}>{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad" style={{ background: 'var(--gradient-soft)' }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <div className="text-center mb-5">
            <span className="eyebrow">Questions</span>
            <h2 className="font-display fw-bold mt-2">Frequently asked questions</h2>
          </div>
          <div className="d-flex flex-column gap-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="glass-card p-3 p-md-4">
                <button
                  className="btn w-100 d-flex justify-content-between align-items-center p-0 text-start"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span className="fw-semibold" style={{ fontSize: '0.95rem' }}>{f.q}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }}><ChevronDown size={18} /></motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  style={{ overflow: 'hidden' }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-ink-soft mt-3 mb-0" style={{ fontSize: '0.88rem' }}>{f.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="container">
          <motion.div
            className="glass-panel p-5 text-center position-relative overflow-hidden"
            style={{ background: 'var(--gradient-primary)' }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <h2 className="font-display fw-bold text-white mb-3">Ready to know exactly where you stand?</h2>
            <p className="text-white mb-4" style={{ opacity: 0.9, maxWidth: 520, margin: '0 auto' }}>
              Get your Financial Health Score and loan eligibility in under 3 minutes. No impact on your credit bureau score.
            </p>
            <Link to="/register" className="btn btn-light fw-semibold d-inline-flex align-items-center gap-2">
              Check My Eligibility <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
