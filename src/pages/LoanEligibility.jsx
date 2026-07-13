import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Wallet, Landmark, CalendarClock, ShieldAlert, TrendingUp } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { KpiCard } from '../components/KpiCard';
import { LoanCard } from '../components/Misc';
import RiskMeter from '../components/RiskMeter';
import { loanEligibility, loanComparisons, eligibilityFactors, scores } from '../data/mockData';

export default function LoanEligibility() {
  return (
    <AppLayout title="Loan Eligibility" subtitle="A transparent breakdown of what you can borrow, and why">
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <KpiCard icon={Wallet} label="Affordable EMI" value={`₹${loanEligibility.affordableEmi.toLocaleString('en-IN')}`} color="#2563EB" tint="rgba(37,99,235,0.1)" />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={Landmark} label="Maximum Loan" value={`₹${(loanEligibility.maxLoanAmount / 100000).toFixed(1)}L`} color="#06B6D4" tint="rgba(6,182,212,0.1)" delay={0.05} />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={CalendarClock} label="Recommended Tenure" value={`${loanEligibility.recommendedTenure} months`} color="#8B5CF6" tint="rgba(139,92,246,0.1)" delay={0.1} />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={TrendingUp} label="Interest Range" value={loanEligibility.interestRateRange} color="#F59E0B" tint="rgba(245,158,11,0.1)" delay={0.15} />
        </div>
      </div>

      <div className="row g-4 mb-2">
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 text-center">
            <h6 className="text-ink-faint mb-2" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Risk Category</h6>
            <div className="d-flex justify-content-center mb-2">
              <RiskMeter value={100 - scores.approvalProbability} size={180} />
            </div>
            <span className="pill-badge pill-success">{loanEligibility.riskCategory}</span>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-semibold mb-0">Approval Probability</h6>
              <span className="font-display fw-bold" style={{ fontSize: '1.6rem', color: 'var(--success)' }}>{loanEligibility.approvalProbability}%</span>
            </div>
            <div className="progress-track mb-3" style={{ height: 14 }}>
              <div className="progress-fill" style={{ width: `${loanEligibility.approvalProbability}%` }} />
            </div>
            <h6 className="fw-semibold mt-4 mb-3">Eligibility Factor Contribution</h6>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={eligibilityFactors} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(15,23,42,0.06)" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="factor" width={160} tick={{ fontSize: 11.5 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => `${v}/100`} />
                <Bar dataKey="score" fill="#2563EB" radius={[0, 8, 8, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <h6 className="fw-semibold mt-4 mb-3">Compare Lender Offers</h6>
      <div className="row g-4">
        {loanComparisons.map((l, i) => (
          <div className="col-md-4" key={l.lender}>
            <LoanCard {...l} lender={l.lender} highlight={i === 0} delay={i * 0.1} />
          </div>
        ))}
      </div>

      <div className="glass-card p-4 mt-4 d-flex align-items-start gap-3">
        <div className="kpi-icon flex-shrink-0" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--warning)' }}>
          <ShieldAlert size={20} />
        </div>
        <div>
          <h6 className="fw-semibold mb-1">Good to know</h6>
          <p className="text-ink-soft mb-0" style={{ fontSize: '0.85rem' }}>
            These figures are indicative, generated from your latest financial snapshot. Final approval and rate depend on the lender's own underwriting policy and full KYC verification.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
