import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Brain, ShieldCheck, Gauge } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import RiskMeter from '../components/RiskMeter';
import { ProgressBar } from '../components/KpiCard';
import { defaultPrediction } from '../data/mockData';

const barColors = ['#2563EB', '#06B6D4', '#22C55E', '#F59E0B', '#8B5CF6'];

export default function DefaultPrediction() {
  return (
    <AppLayout title="Default Prediction" subtitle="An explainable model of your repayment risk — not a black box">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="glass-card p-4 text-center h-100">
            <h6 className="text-ink-faint mb-3" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Default Probability</h6>
            <div className="d-flex justify-content-center mb-2">
              <RiskMeter value={defaultPrediction.probability} size={200} />
            </div>
            <p className="text-ink-soft mb-0" style={{ fontSize: '0.85rem' }}>
              Out of 100 similar borrower profiles, roughly {defaultPrediction.probability} are predicted to default within 12 months.
            </p>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="row g-3 mb-4">
            <div className="col-6">
              <div className="kpi-card d-flex align-items-center gap-3 h-100">
                <div className="kpi-icon" style={{ background: 'rgba(34,197,94,0.1)', color: 'var(--success)' }}><ShieldCheck size={20} /></div>
                <div>
                  <div className="text-ink-faint" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Risk Level</div>
                  <div className="font-display fw-bold" style={{ fontSize: '1.2rem' }}>{defaultPrediction.riskLevel}</div>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="kpi-card d-flex align-items-center gap-3 h-100">
                <div className="kpi-icon" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><Gauge size={20} /></div>
                <div>
                  <div className="text-ink-faint" style={{ fontSize: '0.78rem', fontWeight: 600 }}>Model Confidence</div>
                  <div className="font-display fw-bold" style={{ fontSize: '1.2rem' }}>{defaultPrediction.confidence}%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-4">
            <h6 className="fw-semibold mb-3">Feature Importance</h6>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={defaultPrediction.featureImportance} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(15,23,42,0.06)" />
                <XAxis type="number" domain={[0, 40]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <YAxis type="category" dataKey="feature" width={180} tick={{ fontSize: 11.5 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => `${v}% weight`} />
                <Bar dataKey="weight" radius={[0, 8, 8, 0]} barSize={18}>
                  {defaultPrediction.featureImportance.map((_, i) => <Cell key={i} fill={barColors[i % barColors.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card p-4 mt-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <Brain size={18} className="text-primary" />
          <h6 className="fw-semibold mb-0">Explainable AI: How this prediction was made</h6>
        </div>
        <p className="text-ink-soft" style={{ fontSize: '0.87rem' }}>
          The model is a gradient-boosted ensemble trained on repayment outcomes across 40,000+ anonymized loan accounts.
          Your <strong>Repayment History</strong> (32% weight) and <strong>Debt-to-Income Ratio</strong> (24% weight) are the two
          strongest signals, together explaining over half of your predicted risk. No single feature can override the overall
          score — this keeps the model resistant to gaming any one input.
        </p>
        <ProgressBar value={100 - defaultPrediction.probability} label="Predicted Repayment Likelihood" color="linear-gradient(90deg,#22C55E,#06B6D4)" />
      </div>
    </AppLayout>
  );
}
