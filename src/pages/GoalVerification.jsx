import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap, HeartPulse, Briefcase, Sprout, Home, Car, ShieldAlert, Gem, Sparkles, CheckCircle2,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { AIInsightCard } from '../components/Misc';
import { goalCategories } from '../data/mockData';

const iconMap = { GraduationCap, HeartPulse, Briefcase, Sprout, Home, Car, ShieldAlert, Gem };

const analysisByGoal = {
  education: { maxLoan: '₹8.5L', rate: '9.8% – 11.2%', note: 'Education loans carry preferential rates and a moratorium until 6 months after course completion.' },
  medical: { maxLoan: '₹4.2L', rate: '10.5% – 12.8%', note: 'Fast-tracked disbursal available within 24 hours for verified medical emergencies.' },
  business: { maxLoan: '₹9.8L', rate: '12.0% – 15.5%', note: 'Working capital assessment factored in GST returns and UPI merchant cash flow.' },
  agriculture: { maxLoan: '₹5.5L', rate: '7.0% – 9.5%', note: 'Eligible for Kisan Credit Card linked subsidy — effective rate may reduce further.' },
  home: { maxLoan: '₹6.2L', rate: '11.5% – 13.2%', note: 'Matches your existing home renovation loan profile and repayment history.' },
  vehicle: { maxLoan: '₹7.0L', rate: '10.2% – 12.5%', note: 'Vehicle serves as collateral, typically improving approval odds by 6-9%.' },
  emergency: { maxLoan: '₹3.0L', rate: '13.5% – 16.0%', note: 'Instant approval track — minimal documentation, higher indicative rate.' },
  luxury: { maxLoan: '₹4.5L', rate: '14.0% – 17.5%', note: 'Discretionary purchases are weighed more conservatively in risk scoring.' },
};

export default function GoalVerification() {
  const [selected, setSelected] = useState(null);
  const analysis = selected ? analysisByGoal[selected] : null;
  const goal = goalCategories.find((g) => g.id === selected);

  return (
    <AppLayout title="Goal Verification" subtitle="Tell us what the loan is for — we tailor eligibility to real intent">
      <div className="row g-3">
        {goalCategories.map((g, i) => {
          const Icon = iconMap[g.icon];
          const isActive = selected === g.id;
          return (
            <div className="col-6 col-md-3" key={g.id}>
              <motion.button
                className="glass-card p-4 w-100 h-100 text-start border-0"
                style={isActive ? { boxShadow: `0 0 0 2px ${g.color}, var(--shadow-lg)` } : undefined}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelected(g.id)}
              >
                <div className="kpi-icon mb-3" style={{ background: `${g.color}1a`, color: g.color }}>
                  <Icon size={20} />
                </div>
                <h6 className="fw-semibold mb-1 d-flex align-items-center gap-2">
                  {g.label}
                  {isActive && <CheckCircle2 size={15} color={g.color} />}
                </h6>
                <p className="text-ink-faint mb-0" style={{ fontSize: '0.78rem' }}>{g.desc}</p>
              </motion.button>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {analysis && (
          <motion.div
            className="mt-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="glass-card p-4 mb-4" style={{ borderLeft: `4px solid ${goal.color}` }}>
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                <div>
                  <span className="eyebrow">Goal Selected</span>
                  <h5 className="fw-bold mb-0">{goal.label} Loan</h5>
                </div>
                <span className="pill-badge pill-success">Verified Intent</span>
              </div>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="surface-card p-3 text-center">
                    <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Estimated Max Loan</div>
                    <div className="fw-bold font-display">{analysis.maxLoan}</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="surface-card p-3 text-center">
                    <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Indicative Rate</div>
                    <div className="fw-bold font-display">{analysis.rate}</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="surface-card p-3 text-center">
                    <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Category Fit</div>
                    <div className="fw-bold font-display" style={{ color: 'var(--success)' }}>Strong</div>
                  </div>
                </div>
              </div>
            </div>

            <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Sparkles size={16} className="text-primary" /> AI Analysis & Recommendations</h6>
            <div className="d-flex flex-column gap-3">
              <AIInsightCard title="Goal-matched lender panel available" detail={analysis.note} impact="Recommended" tone="success" />
              <AIInsightCard title="Documents you'll likely need" detail="Identity proof, latest 6-month bank statement, and a purpose declaration specific to this goal category." tone="info" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}
