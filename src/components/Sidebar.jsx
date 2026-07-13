import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, HeartPulse, Landmark, ShieldCheck, Target,
  Sparkles, Fingerprint, FileSearch, AlertOctagon, UserCircle, Zap,
} from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/financial-health', label: 'Financial Health', icon: HeartPulse },
  { to: '/loan-eligibility', label: 'Loan Eligibility', icon: Landmark },
  { to: '/accountability-score', label: 'Accountability', icon: ShieldCheck },
  { to: '/goal-verification', label: 'Goal Verification', icon: Target },
  { to: '/ai-advisor', label: 'AI Advisor', icon: Sparkles },
  { to: '/alternative-credit', label: 'Alt. Credit Score', icon: Fingerprint },
  { to: '/bank-statement', label: 'Bank Statement', icon: FileSearch },
  { to: '/default-prediction', label: 'Default Prediction', icon: AlertOctagon },
  { to: '/profile', label: 'Profile', icon: UserCircle },
];

export default function Sidebar({ show, onClose }) {
  return (
    <>
      <div className={`sidebar-backdrop d-lg-none ${show ? 'd-block' : 'd-none'}`}
        style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.4)', zIndex: 1040 }}
        onClick={onClose} />
      <aside
        className={`app-sidebar d-flex flex-column p-3 ${show ? 'open' : ''}`}
        style={{ width: 250, position: 'fixed', top: 0, bottom: 0, left: 0, zIndex: 1045 }}
      >
        <div className="d-flex align-items-center gap-2 fw-bold font-display mb-4 px-1">
          <span className="brand-mark"><Zap size={18} /></span>
          LoanIQ
        </div>
        <nav className="d-flex flex-column gap-1 flex-grow-1" style={{ overflowY: 'auto' }}>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="glass-card p-3 mt-3 text-center">
          <div className="text-ink-faint" style={{ fontSize: '0.75rem' }}>Approval Probability</div>
          <div className="font-display fw-bold text-gradient" style={{ fontSize: '1.5rem' }}>87%</div>
        </div>
      </aside>
      <style>{`
        .app-sidebar {
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        .app-sidebar.open {
          transform: translateX(0);
        }
        @media (min-width: 992px) {
          .app-sidebar {
            transform: translateX(0) !important;
          }
        }
      `}</style>
    </>
  );
}
