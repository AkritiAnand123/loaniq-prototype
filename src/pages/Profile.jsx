import React, { useState } from 'react';
import {
  User, Mail, Phone, MapPin, Briefcase, Landmark, FileText, Sparkles,
  Settings, Bell, Lock, Download, CheckCircle2,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { user, loanProgress } from '../data/mockData';

const linkedAccounts = [
  { bank: 'HDFC Bank', type: 'Savings •••• 4821', status: 'Active' },
  { bank: 'ICICI Bank', type: 'Salary •••• 1190', status: 'Active' },
];

const documents = [
  { name: 'PAN Card', status: 'Verified' },
  { name: 'Aadhaar Card', status: 'Verified' },
  { name: 'Salary Slip — Jun 2026', status: 'Verified' },
  { name: 'Bank Statement — 6 months', status: 'Verified' },
];

const loanHistory = [
  { name: 'Home Renovation Loan', amount: '₹5,00,000', status: 'Active', date: 'Jun 2025' },
  { name: 'Two-Wheeler Loan', amount: '₹85,000', status: 'Closed', date: 'Mar 2023' },
];

const tabs = ['Personal Info', 'Linked Accounts', 'Documents', 'Loan History', 'AI Reports', 'Settings'];

export default function Profile() {
  const [tab, setTab] = useState(tabs[0]);

  return (
    <AppLayout title="Profile" subtitle="Manage your personal information, accounts and documents">
      <div className="glass-card p-4 mb-4 d-flex align-items-center gap-4 flex-wrap">
        <div className="d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0" style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--gradient-primary)', fontSize: '1.4rem' }}>
          {user.avatarInitials}
        </div>
        <div className="flex-grow-1">
          <h5 className="fw-bold mb-0">{user.name}</h5>
          <p className="text-ink-soft mb-1" style={{ fontSize: '0.87rem' }}>{user.occupation}</p>
          <span className="pill-badge pill-success"><CheckCircle2 size={13} /> KYC Verified</span>
        </div>
        <div className="text-end">
          <div className="text-ink-faint" style={{ fontSize: '0.78rem' }}>Member since</div>
          <div className="fw-semibold">{user.memberSince}</div>
        </div>
      </div>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {tabs.map((t) => (
          <button
            key={t}
            className="btn"
            style={{
              borderRadius: 100, fontSize: '0.85rem', fontWeight: 600, padding: '0.5rem 1.1rem',
              background: tab === t ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.6)',
              color: tab === t ? '#fff' : 'var(--ink-soft)',
              border: `1px solid ${tab === t ? 'transparent' : 'var(--border)'}`,
            }}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Personal Info' && (
        <div className="glass-card p-4">
          <div className="row g-4">
            {[
              { icon: User, label: 'Full Name', value: user.name },
              { icon: Mail, label: 'Email', value: user.email },
              { icon: Phone, label: 'Phone', value: user.phone },
              { icon: MapPin, label: 'Location', value: user.city },
              { icon: Briefcase, label: 'Occupation', value: user.occupation },
              { icon: Lock, label: 'PAN', value: user.pan },
            ].map((f) => (
              <div className="col-md-6" key={f.label}>
                <div className="d-flex align-items-center gap-3">
                  <div className="kpi-icon" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><f.icon size={18} /></div>
                  <div>
                    <div className="text-ink-faint" style={{ fontSize: '0.75rem' }}>{f.label}</div>
                    <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{f.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Linked Accounts' && (
        <div className="glass-card p-3">
          {linkedAccounts.map((a, i) => (
            <div key={a.bank} className={`d-flex align-items-center justify-content-between py-3 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)' }}>
              <div className="d-flex align-items-center gap-3">
                <div className="kpi-icon" style={{ background: 'rgba(6,182,212,0.1)', color: 'var(--accent)' }}><Landmark size={18} /></div>
                <div>
                  <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{a.bank}</div>
                  <div className="text-ink-faint" style={{ fontSize: '0.78rem' }}>{a.type}</div>
                </div>
              </div>
              <span className="pill-badge pill-success">{a.status}</span>
            </div>
          ))}
          <button className="btn btn-outline-brand mt-3">+ Link New Account</button>
        </div>
      )}

      {tab === 'Documents' && (
        <div className="glass-card p-3">
          {documents.map((d, i) => (
            <div key={d.name} className={`d-flex align-items-center justify-content-between py-3 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)' }}>
              <div className="d-flex align-items-center gap-3">
                <div className="kpi-icon" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><FileText size={18} /></div>
                <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>{d.name}</span>
              </div>
              <span className="pill-badge pill-success">{d.status}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'Loan History' && (
        <div className="glass-card p-3">
          {loanHistory.map((l, i) => (
            <div key={l.name} className={`d-flex align-items-center justify-content-between py-3 ${i !== 0 ? 'border-top' : ''}`} style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{l.name}</div>
                <div className="text-ink-faint" style={{ fontSize: '0.78rem' }}>Since {l.date}</div>
              </div>
              <div className="text-end">
                <div className="fw-bold font-display">{l.amount}</div>
                <span className={`pill-badge ${l.status === 'Active' ? 'pill-info' : 'pill-success'}`}>{l.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'AI Reports' && (
        <div className="glass-card p-4 d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div className="d-flex align-items-center gap-3">
            <div className="kpi-icon" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}><Sparkles size={18} /></div>
            <div>
              <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>Full Financial Health Report — July 2026</div>
              <div className="text-ink-faint" style={{ fontSize: '0.78rem' }}>Includes all scores, breakdowns and AI recommendations</div>
            </div>
          </div>
          <button className="btn btn-gradient d-flex align-items-center gap-2"><Download size={15} /> Download PDF</button>
        </div>
      )}

      {tab === 'Settings' && (
        <div className="glass-card p-4 d-flex flex-column gap-3">
          {[
            { icon: Bell, label: 'Push notifications for score changes', checked: true },
            { icon: Mail, label: 'Weekly financial health email digest', checked: true },
            { icon: Lock, label: 'Two-factor authentication', checked: false },
          ].map((s) => (
            <div key={s.label} className="d-flex align-items-center justify-content-between py-2 border-bottom" style={{ borderColor: 'var(--border)' }}>
              <div className="d-flex align-items-center gap-3">
                <s.icon size={18} className="text-ink-soft" />
                <span style={{ fontSize: '0.88rem' }}>{s.label}</span>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" defaultChecked={s.checked} style={{ width: 40, height: 22 }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
