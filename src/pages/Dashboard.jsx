import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid,
} from 'recharts';
import {
  Wallet, PiggyBank, TrendingUp, ArrowRight, Landmark, FileSearch,
  Target, Sparkles, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ScoreRing from '../components/ScoreRing';
import RiskMeter from '../components/RiskMeter';
import { KpiCard, ProgressBar } from '../components/KpiCard';
import { AIInsightCard } from '../components/Misc';
import {
  user, scores, monthlySpending, savingsTrend, recentTransactions,
  loanProgress, aiRecommendations,
} from '../data/mockData';

export default function Dashboard() {
  return (
    <AppLayout title={`Welcome back, ${user.name.split(' ')[0]}`} subtitle="Here's your complete financial snapshot for July 2026">

      {/* Top KPIs */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <KpiCard icon={Wallet} label="Monthly Income" value="₹74,000" sub="+4.2% vs last month" color="#2563EB" tint="rgba(37,99,235,0.1)" />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={PiggyBank} label="Total Savings" value="₹1,08,200" sub="26.3k saved this month" color="#22C55E" tint="rgba(34,197,94,0.1)" delay={0.05} />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={Landmark} label="Active Loan" value="₹5,00,000" sub="13 of 36 EMIs paid" color="#06B6D4" tint="rgba(6,182,212,0.1)" delay={0.1} />
        </div>
        <div className="col-6 col-lg-3">
          <KpiCard icon={TrendingUp} label="Approval Odds" value="87%" sub="High confidence" color="#F59E0B" tint="rgba(245,158,11,0.1)" delay={0.15} />
        </div>
      </div>

      <div className="row g-4">
        {/* Scores column */}
        <div className="col-lg-4 d-flex flex-column gap-4">
          <div className="glass-card p-4 text-center">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Financial Health Score</h6>
            <div className="d-flex justify-content-center">
              <ScoreRing value={scores.financialHealth} label="out of 100" size={168} />
            </div>
            <p className="text-ink-soft mt-3 mb-0" style={{ fontSize: '0.85rem' }}>Good — better than 68% of applicants in your income bracket.</p>
          </div>

          <div className="glass-card p-4">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Accountability & Alt Credit</h6>
            <div className="d-flex justify-content-around">
              <div className="text-center">
                <ScoreRing value={scores.accountability} label="Accountability" size={110} strokeWidth={9} valueFontSize={22} />
              </div>
              <div className="text-center">
                <ScoreRing value={scores.altCredit} max={900} label="Alt Credit" size={110} strokeWidth={9} valueFontSize={20} />
              </div>
            </div>
          </div>

          <div className="glass-card p-4 text-center">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Default Risk Gauge</h6>
            <div className="d-flex justify-content-center">
              <RiskMeter value={scores.defaultProbability} size={190} />
            </div>
          </div>
        </div>

        {/* Middle + right column */}
        <div className="col-lg-8 d-flex flex-column gap-4">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <div>
                <h6 className="fw-semibold mb-0">Loan Eligibility Status</h6>
                <span className="text-ink-faint" style={{ fontSize: '0.8rem' }}>Based on your latest financial snapshot</span>
              </div>
              <span className="pill-badge pill-success">Eligible — Low-Moderate Risk</span>
            </div>
            <div className="row g-3 text-center">
              <div className="col-6 col-md-3">
                <div className="surface-card p-3">
                  <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Affordable EMI</div>
                  <div className="fw-bold font-display">₹18,600</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="surface-card p-3">
                  <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Max Loan</div>
                  <div className="fw-bold font-display">₹6.2L</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="surface-card p-3">
                  <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Tenure</div>
                  <div className="fw-bold font-display">36 mo</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="surface-card p-3">
                  <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Approval Odds</div>
                  <div className="fw-bold font-display" style={{ color: 'var(--success)' }}>87%</div>
                </div>
              </div>
            </div>
            <Link to="/loan-eligibility" className="btn btn-outline-brand mt-3 d-inline-flex align-items-center gap-2" style={{ fontSize: '0.85rem' }}>
              View Full Eligibility Report <ArrowRight size={15} />
            </Link>
          </div>

          <div className="row g-4">
            <div className="col-md-7">
              <div className="glass-card p-4 h-100">
                <h6 className="fw-semibold mb-3">Monthly Spending vs Income</h6>
                <ResponsiveContainer width="100%" height={210}>
                  <AreaChart data={monthlySpending}>
                    <defs>
                      <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(15,23,42,0.06)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
                    <Area type="monotone" dataKey="income" stroke="#06B6D4" fill="url(#incomeGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="spend" stroke="#2563EB" fill="url(#spendGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="col-md-5">
              <div className="glass-card p-4 h-100">
                <h6 className="fw-semibold mb-3">Savings Trend</h6>
                <ResponsiveContainer width="100%" height={210}>
                  <LineChart data={savingsTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(15,23,42,0.06)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
                    <Line type="monotone" dataKey="savings" stroke="#22C55E" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-1">
        {/* AI recommendations */}
        <div className="col-lg-7">
          <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Sparkles size={16} className="text-primary" /> AI Recommendations</h6>
          <div className="d-flex flex-column gap-3">
            {aiRecommendations.map((r, i) => (
              <AIInsightCard key={r.title} {...r} delay={i * 0.1} />
            ))}
          </div>
        </div>

        {/* Recent transactions */}
        <div className="col-lg-5">
          <h6 className="fw-semibold mb-3">Recent Transactions</h6>
          <div className="glass-card p-3">
            {recentTransactions.slice(0, 6).map((t, i) => (
              <div key={t.id} className={`d-flex align-items-center justify-content-between py-2 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center gap-2">
                  <div className="kpi-icon" style={{ width: 34, height: 34, background: t.type === 'credit' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.08)', color: t.type === 'credit' ? 'var(--success)' : 'var(--danger)' }}>
                    {t.type === 'credit' ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{t.name}</div>
                    <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>{t.date}</div>
                  </div>
                </div>
                <span className="fw-semibold" style={{ fontSize: '0.85rem', color: t.type === 'credit' ? 'var(--success)' : 'var(--ink)' }}>
                  {t.type === 'credit' ? '+' : ''}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-lg-7">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-semibold mb-0">Loan Progress — {loanProgress.loanType}</h6>
              <span className="text-ink-faint" style={{ fontSize: '0.8rem' }}>Next EMI: {loanProgress.nextEmiDate}</span>
            </div>
            <ProgressBar value={loanProgress.repaid} max={loanProgress.principal} label={`₹${loanProgress.repaid.toLocaleString('en-IN')} repaid of ₹${loanProgress.principal.toLocaleString('en-IN')}`} showValue={false} />
            <div className="d-flex justify-content-between text-ink-faint mt-2" style={{ fontSize: '0.78rem' }}>
              <span>{loanProgress.monthsPaid}/{loanProgress.tenureMonths} EMIs paid</span>
              <span>EMI: ₹{loanProgress.emiAmount.toLocaleString('en-IN')}/mo</span>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <h6 className="fw-semibold mb-3">Quick Actions</h6>
          <div className="row g-2">
            {[
              { to: '/financial-health', label: 'Analyze Finances', icon: Wallet },
              { to: '/loan-eligibility', label: 'Check Eligibility', icon: Landmark },
              { to: '/goal-verification', label: 'New Loan Goal', icon: Target },
              { to: '/bank-statement', label: 'Upload Statement', icon: FileSearch },
            ].map((a) => (
              <div className="col-6" key={a.to}>
                <Link to={a.to} className="glass-card p-3 d-flex flex-column align-items-center text-center text-decoration-none text-reset h-100">
                  <div className="kpi-icon mb-2" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><a.icon size={18} /></div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{a.label}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
