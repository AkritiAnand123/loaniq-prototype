import React, { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Wallet, TrendingDown, PiggyBank, CreditCard, Sparkles } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ScoreRing from '../components/ScoreRing';
import { ProgressBar } from '../components/KpiCard';
import { AIInsightCard } from '../components/Misc';
import { UploadArea } from '../components/Layout';
import { spendCategories } from '../data/mockData';

export default function FinancialHealthAnalyzer() {
  const [form, setForm] = useState({ income: 74000, expenses: 47700, savings: 26300, emis: 14200 });

  const update = (key) => (e) => setForm({ ...form, [key]: Number(e.target.value) });

  const { score, savingsRatio, debtRatio, expenseRatio } = useMemo(() => {
    const savingsRatio = Math.min((form.savings / form.income) * 100, 100);
    const debtRatio = Math.min((form.emis / form.income) * 100, 100);
    const expenseRatio = Math.min((form.expenses / form.income) * 100, 100);
    const raw = (savingsRatio * 0.4) + ((100 - debtRatio) * 0.35) + ((100 - expenseRatio) * 0.25);
    return { score: Math.round(Math.max(0, Math.min(raw, 100))), savingsRatio: Math.round(savingsRatio), debtRatio: Math.round(debtRatio), expenseRatio: Math.round(expenseRatio) };
  }, [form]);

  const insights = [
    { title: 'Savings ratio is healthy', detail: `You save ${savingsRatio}% of your income, above the 20% RBI-aligned benchmark.`, impact: 'Strong', tone: 'success' },
    { title: 'Debt-to-income is manageable', detail: `Your EMIs consume ${debtRatio}% of income — under the recommended 40% ceiling.`, impact: `${debtRatio}%`, tone: debtRatio > 40 ? 'warning' : 'info' },
    { title: 'Consider trimming discretionary spend', detail: 'Dining and subscriptions make up 12% of your expenses — small cuts compound quickly.', impact: '+3 pts', tone: 'warning' },
  ];

  return (
    <AppLayout title="Financial Health Analyzer" subtitle="Enter your details or upload a statement for an instant score">
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="glass-card p-4 mb-4">
            <h6 className="fw-semibold mb-3">Your Financial Snapshot</h6>
            {[
              { key: 'income', label: 'Monthly Income', icon: Wallet, min: 10000, max: 300000, step: 1000 },
              { key: 'expenses', label: 'Monthly Expenses', icon: TrendingDown, min: 5000, max: 200000, step: 500 },
              { key: 'savings', label: 'Monthly Savings', icon: PiggyBank, min: 0, max: 150000, step: 500 },
              { key: 'emis', label: 'Existing EMIs', icon: CreditCard, min: 0, max: 100000, step: 500 },
            ].map((f) => (
              <div className="mb-3" key={f.key}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="fw-semibold d-flex align-items-center gap-2" style={{ fontSize: '0.85rem' }}>
                    <f.icon size={15} className="text-primary" /> {f.label}
                  </label>
                  <span className="fw-bold" style={{ fontSize: '0.85rem' }}>₹{form[f.key].toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  className="form-range"
                  min={f.min} max={f.max} step={f.step}
                  value={form[f.key]}
                  onChange={update(f.key)}
                />
              </div>
            ))}
          </div>

          <div className="glass-card p-4">
            <h6 className="fw-semibold mb-3">Or Upload Bank Statement</h6>
            <UploadArea />
            <p className="text-ink-faint mt-3 mb-0" style={{ fontSize: '0.78rem' }}>We auto-fill the fields above from 6 months of statement history — your inputs remain fully editable.</p>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="glass-card p-4 mb-4 text-center">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Financial Health Score</h6>
            <div className="d-flex justify-content-center mb-3">
              <ScoreRing value={score} label="out of 100" size={200} />
            </div>
            <span className={`pill-badge ${score >= 70 ? 'pill-success' : score >= 45 ? 'pill-warning' : 'pill-danger'}`}>
              {score >= 70 ? 'Good Standing' : score >= 45 ? 'Needs Attention' : 'At Risk'}
            </span>
          </div>

          <div className="glass-card p-4 mb-4">
            <h6 className="fw-semibold mb-3">Financial Breakdown</h6>
            <ProgressBar value={savingsRatio} label="Savings Ratio" color="linear-gradient(90deg,#22C55E,#06B6D4)" />
            <ProgressBar value={debtRatio} label="Debt-to-Income Ratio" color="linear-gradient(90deg,#F59E0B,#EF4444)" />
            <ProgressBar value={expenseRatio} label="Expense-to-Income Ratio" color="linear-gradient(90deg,#2563EB,#1E40AF)" />
          </div>

          <div className="glass-card p-4 mb-4">
            <h6 className="fw-semibold mb-3">Where Your Money Goes</h6>
            <div className="row align-items-center">
              <div className="col-md-6">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={spendCategories} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                      {spendCategories.map((c) => <Cell key={c.name} fill={c.color} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="col-md-6">
                {spendCategories.map((c) => (
                  <div key={c.name} className="d-flex align-items-center justify-content-between mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span style={{ width: 10, height: 10, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
                      <span style={{ fontSize: '0.82rem' }}>{c.name}</span>
                    </div>
                    <span className="fw-semibold" style={{ fontSize: '0.82rem' }}>₹{c.value.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Sparkles size={16} className="text-primary" /> Insights & Recommendations</h6>
          <div className="d-flex flex-column gap-3">
            {insights.map((r, i) => <AIInsightCard key={r.title} {...r} delay={i * 0.1} />)}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
