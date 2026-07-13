import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Bot, User, TrendingUp, ShieldAlert, Landmark } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { AIInsightCard } from '../components/Misc';
import { aiRecommendations, loanEligibility } from '../data/mockData';

const initialMessages = [
  { from: 'ai', text: "Hi Ananya! I've reviewed your latest financial snapshot. Your Financial Health Score is 78/100 — good standing. Would you like a suggested loan amount or ways to improve your score first?" },
  { from: 'user', text: 'Show me a suggested loan amount.' },
  { from: 'ai', text: `Based on your affordable EMI of ₹18,600 and current obligations, I'd recommend borrowing up to ₹5.5L rather than your full eligibility of ₹6.2L — this keeps your debt-to-income ratio under 35% even after the new EMI.` },
];

const quickPrompts = [
  'Why is my approval probability 87%?',
  'How can I improve my Accountability Score?',
  'What happens if I miss an EMI?',
];

export default function AIAdvisor() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'ai', text: "That's a great question — based on your repayment history and cash flow patterns, this factor contributes moderately to your overall score. I'd recommend checking your Accountability Score page for the full breakdown." }]);
    }, 700);
  };

  return (
    <AppLayout title="AI Loan Advisor" subtitle="Your personal, explainable guide to borrowing responsibly">
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="glass-card p-3 p-md-4 d-flex flex-column" style={{ height: 560 }}>
            <div className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--border)' }}>
              <div className="kpi-icon" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><Bot size={18} /></div>
              <div>
                <div className="fw-semibold" style={{ fontSize: '0.92rem' }}>LoanIQ AI Advisor</div>
                <div className="text-ink-faint" style={{ fontSize: '0.75rem' }}>Online — explains every score, in plain language</div>
              </div>
            </div>

            <div className="flex-grow-1" style={{ overflowY: 'auto' }}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  className={`d-flex mb-3 ${m.from === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {m.from === 'ai' && <div className="kpi-icon me-2 flex-shrink-0" style={{ width: 32, height: 32, background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><Bot size={15} /></div>}
                  <div
                    className="p-3"
                    style={{
                      maxWidth: '75%',
                      borderRadius: 16,
                      fontSize: '0.87rem',
                      background: m.from === 'user' ? 'var(--gradient-primary)' : 'var(--surface)',
                      color: m.from === 'user' ? '#fff' : 'var(--ink)',
                      border: m.from === 'ai' ? '1px solid var(--border)' : 'none',
                    }}
                  >
                    {m.text}
                  </div>
                  {m.from === 'user' && <div className="kpi-icon ms-2 flex-shrink-0" style={{ width: 32, height: 32, background: 'rgba(15,23,42,0.06)', color: 'var(--ink-soft)' }}><User size={15} /></div>}
                </motion.div>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              {quickPrompts.map((q) => (
                <button key={q} className="btn btn-outline-brand py-1 px-3" style={{ fontSize: '0.78rem' }} onClick={() => send(q)}>{q}</button>
              ))}
            </div>

            <form className="d-flex gap-2" onSubmit={(e) => { e.preventDefault(); send(input); }}>
              <input
                className="form-control"
                style={{ borderRadius: 100 }}
                placeholder="Ask about your score, eligibility, or a loan strategy..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="btn btn-gradient rounded-circle d-flex align-items-center justify-content-center" style={{ width: 44, height: 44, flexShrink: 0 }}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-4 d-flex flex-column gap-4">
          <div className="glass-card p-4">
            <h6 className="text-ink-faint mb-2" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase' }}>Suggested Loan Amount</h6>
            <div className="font-display fw-bold text-gradient" style={{ fontSize: '2rem' }}>₹5,50,000</div>
            <p className="text-ink-soft mb-0" style={{ fontSize: '0.82rem' }}>Slightly below your ₹6.2L max eligibility for a safer debt-to-income buffer.</p>
          </div>
          <div className="glass-card p-4">
            <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><ShieldAlert size={16} className="text-warning" /> Risk Warning</h6>
            <p className="text-ink-soft mb-0" style={{ fontSize: '0.84rem' }}>
              Borrowing above ₹6.2L would push your EMI-to-income ratio past 40%, increasing default risk classification from Low-Moderate to Moderate.
            </p>
          </div>
          <div>
            <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Sparkles size={16} className="text-primary" /> Improvement Tips</h6>
            <div className="d-flex flex-column gap-3">
              {aiRecommendations.map((r, i) => <AIInsightCard key={r.title} {...r} delay={i * 0.1} />)}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
