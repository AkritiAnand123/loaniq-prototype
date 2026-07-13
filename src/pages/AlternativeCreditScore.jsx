import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Smartphone, Landmark, Zap, ShieldCheck, Fingerprint } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ScoreRing from '../components/ScoreRing';
import { KpiCard, ProgressBar } from '../components/KpiCard';
import { altCredit } from '../data/mockData';

export default function AlternativeCreditScore() {
  return (
    <AppLayout title="Alternative Credit Score" subtitle="Creditworthiness built from real financial behaviour, not just bureau files">
      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <div className="glass-card p-4 text-center h-100">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Alternative Credit Score</h6>
            <div className="d-flex justify-content-center mb-3">
              <ScoreRing value={altCredit.score} max={900} label="out of 900" size={190} />
            </div>
            <span className="pill-badge pill-success">Excellent</span>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="row g-3 h-100">
            <div className="col-6">
              <KpiCard icon={Smartphone} label="UPI Consistency" value={`${altCredit.upiConsistency}%`} color="#2563EB" tint="rgba(37,99,235,0.1)" />
            </div>
            <div className="col-6">
              <KpiCard icon={Landmark} label="Cash Flow Stability" value={`${altCredit.cashFlowStability}%`} color="#06B6D4" tint="rgba(6,182,212,0.1)" delay={0.05} />
            </div>
            <div className="col-6">
              <KpiCard icon={Zap} label="Utility Payment Consistency" value={`${altCredit.utilityPaymentConsistency}%`} color="#F59E0B" tint="rgba(245,158,11,0.1)" delay={0.1} />
            </div>
            <div className="col-6">
              <KpiCard icon={ShieldCheck} label="Trust Score" value={`${altCredit.trustScore}/100`} color="#22C55E" tint="rgba(34,197,94,0.1)" delay={0.15} />
            </div>
            <div className="col-12">
              <div className="kpi-card d-flex align-items-center gap-3">
                <div className="kpi-icon" style={{ background: 'rgba(139,92,246,0.1)', color: '#8B5CF6' }}><Fingerprint size={20} /></div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-ink-faint" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Financial Stability Index</span>
                    <span className="fw-bold" style={{ fontSize: '0.85rem' }}>{altCredit.financialStabilityIndex}/100</span>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${altCredit.financialStabilityIndex}%` }} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="glass-card p-4 h-100">
            <h6 className="fw-semibold mb-3">UPI Transaction Volume (6 months)</h6>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={altCredit.upiVolume}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(15,23,42,0.06)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip formatter={(v) => `${v} transactions`} />
                <Bar dataKey="txns" fill="#2563EB" radius={[8, 8, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="glass-card p-4 h-100">
            <h6 className="fw-semibold mb-3">Behavioral Scorecard</h6>
            <ProgressBar value={altCredit.upiConsistency} label="UPI Transaction Consistency" />
            <ProgressBar value={altCredit.cashFlowStability} label="Cash Flow Stability" color="linear-gradient(90deg,#06B6D4,#2563EB)" />
            <ProgressBar value={altCredit.utilityPaymentConsistency} label="Utility Payment Consistency" color="linear-gradient(90deg,#F59E0B,#22C55E)" />
            <ProgressBar value={altCredit.financialStabilityIndex} label="Financial Stability Index" color="linear-gradient(90deg,#8B5CF6,#2563EB)" />
          </div>
        </div>
      </div>

      <div className="glass-card p-4 mt-4">
        <h6 className="fw-semibold mb-2">Why alternative data matters</h6>
        <p className="text-ink-soft mb-0" style={{ fontSize: '0.87rem' }}>
          Nearly 190 million Indians have thin or no formal credit files. LoanIQ's Alternative Credit Score uses UPI transaction
          frequency, savings patterns, and utility bill consistency to build a fair creditworthiness picture — giving first-time
          borrowers a real chance at approval.
        </p>
      </div>
    </AppLayout>
  );
}
