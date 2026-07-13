import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { BadgeCheck, Repeat, AlertTriangle, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { UploadArea } from '../components/Layout';
import { Skeleton } from '../components/Misc';
import { bankStatement } from '../data/mockData';

export default function BankStatementAnalyzer() {
  const [analyzing, setAnalyzing] = useState(false);
  const [done, setDone] = useState(true);

  const handleFile = () => {
    setDone(false);
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setDone(true); }, 1800);
  };

  return (
    <AppLayout title="Bank Statement Analyzer" subtitle="Upload a statement — we extract salary, spend patterns and risk signals">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="glass-card p-4 mb-4">
            <h6 className="fw-semibold mb-3">Upload Statement</h6>
            <UploadArea onFile={handleFile} />
          </div>
          {analyzing && (
            <div className="glass-card p-4 d-flex align-items-center gap-3">
              <Loader2 size={20} className="text-primary spin" />
              <span style={{ fontSize: '0.85rem' }} className="text-ink-soft">Analyzing 6 months of transactions...</span>
              <style>{`.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            </div>
          )}
        </div>

        <div className="col-lg-8">
          {analyzing ? (
            <div className="glass-card p-4">
              <Skeleton height={24} width="60%" className="mb-3" />
              <Skeleton height={200} className="mb-3" />
              <Skeleton height={16} width="90%" className="mb-2" />
              <Skeleton height={16} width="75%" />
            </div>
          ) : done && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                  <div className="surface-card p-3 text-center">
                    <div className="text-ink-faint" style={{ fontSize: '0.72rem' }}>Detected Salary</div>
                    <div className="fw-bold font-display">₹{bankStatement.detectedSalary.toLocaleString('en-IN')}</div>
                  </div>
                </div>
                <div className="col-6 col-md-9">
                  <div className="surface-card p-3 d-flex align-items-center gap-2 h-100">
                    <BadgeCheck size={16} className="text-success flex-shrink-0" />
                    <span style={{ fontSize: '0.82rem' }}>Salary consistency: <strong>{bankStatement.salaryConsistency}</strong></span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-4 mb-4">
                <h6 className="fw-semibold mb-3">Monthly Cash Flow</h6>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={bankStatement.cashFlow}>
                    <defs>
                      <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(15,23,42,0.06)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
                    <Area type="monotone" dataKey="inflow" stroke="#22C55E" fill="url(#inGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="outflow" stroke="#EF4444" fill="url(#outGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Repeat size={16} className="text-primary" /> Subscriptions Detected</h6>
                  <div className="glass-card p-3">
                    {bankStatement.subscriptions.map((s, i) => (
                      <div key={s.name} className={`d-flex justify-content-between py-2 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)', fontSize: '0.85rem' }}>
                        <span>{s.name} <span className="text-ink-faint" style={{ fontSize: '0.72rem' }}>({s.cadence})</span></span>
                        <span className="fw-semibold">₹{s.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-md-6">
                  <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><AlertTriangle size={16} className="text-warning" /> Fraud Alerts</h6>
                  <div className="glass-card p-3">
                    {bankStatement.fraudAlerts.map((f) => (
                      <div key={f.label} className="d-flex justify-content-between align-items-center py-2" style={{ fontSize: '0.85rem' }}>
                        <span>{f.label}</span>
                        <span className="pill-badge pill-warning">{f.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass-card p-4 mt-4 d-flex gap-3">
                <div className="kpi-icon flex-shrink-0" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><Sparkles size={20} /></div>
                <div>
                  <h6 className="fw-semibold mb-1">AI Summary</h6>
                  <p className="text-ink-soft mb-0" style={{ fontSize: '0.85rem' }}>
                    Salary is credited consistently on the 1st of each month. Outflows have trended down 14% since April, driven
                    mainly by reduced dining spend. No major red flags detected beyond one low-severity location anomaly.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
