import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ScoreRing from '../components/ScoreRing';
import { ProgressBar } from '../components/KpiCard';
import { AIInsightCard } from '../components/Misc';
import { accountability } from '../data/mockData';

export default function AccountabilityScore() {
  return (
    <AppLayout title="Accountability Score" subtitle="How consistently you save, spend and repay — explained">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="glass-card p-4 text-center h-100">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Responsibility Meter</h6>
            <div className="d-flex justify-content-center mb-3">
              <ScoreRing value={accountability.responsibilityMeter} label="out of 100" size={190} />
            </div>
            <span className="pill-badge pill-success">Highly Responsible</span>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <h6 className="fw-semibold mb-3">Behavioral Breakdown</h6>
            <ProgressBar value={accountability.savingsConsistency} label="Savings Consistency" color="linear-gradient(90deg,#22C55E,#06B6D4)" />
            <ProgressBar value={accountability.spendingDiscipline} label="Spending Discipline" color="linear-gradient(90deg,#2563EB,#1E40AF)" />
            <ProgressBar value={accountability.emiHistoryOnTime} label="EMI History (On-time %)" color="linear-gradient(90deg,#06B6D4,#2563EB)" />
            <ProgressBar value={accountability.billPaymentOnTime} label="Bill Payment History (On-time %)" color="linear-gradient(90deg,#F59E0B,#22C55E)" />
          </div>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-lg-6">
          <h6 className="fw-semibold mb-3">Payment History Log</h6>
          <div className="glass-card p-3">
            {accountability.history.map((h, i) => (
              <div key={h.label} className={`d-flex align-items-center justify-content-between py-3 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="kpi-icon" style={{ width: 36, height: 36, background: h.status === 'On-time' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.12)', color: h.status === 'On-time' ? 'var(--success)' : 'var(--warning)' }}>
                    {h.status === 'On-time' ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.87rem', fontWeight: 600 }}>{h.label}</div>
                    <div className="text-ink-faint" style={{ fontSize: '0.75rem' }}>{h.streak}</div>
                  </div>
                </div>
                <span className={`pill-badge ${h.status === 'On-time' ? 'pill-success' : 'pill-warning'}`}>{h.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-6">
          <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Sparkles size={16} className="text-primary" /> AI Explanation</h6>
          <div className="d-flex flex-column gap-3">
            <AIInsightCard
              title="Your score is driven mainly by EMI discipline"
              detail="96% on-time EMI payments over 13 months is the single biggest contributor to your 82/100 Accountability Score."
              impact="Strong signal"
              tone="success"
            />
            <AIInsightCard
              title="One late utility payment in April"
              detail="A single late electricity bill payment slightly reduced your bill-payment consistency. Auto-pay would prevent recurrence."
              impact="-3 pts"
              tone="warning"
            />
            <AIInsightCard
              title="Spending discipline has room to improve"
              detail="Discretionary spending occasionally exceeds your planned budget by 8-10%. Lenders weigh this less than repayment history, but consistency helps."
              impact="Moderate signal"
              tone="info"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
