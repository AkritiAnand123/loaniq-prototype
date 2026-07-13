import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import { user } from '../data/mockData';

export default function AppTopbar({ title, subtitle, onMenuClick }) {
  return (
    <div className="d-flex align-items-center justify-content-between mb-4 gap-3 flex-wrap">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-light d-lg-none rounded-circle p-2" onClick={onMenuClick}>
          <Menu size={18} />
        </button>
        <div>
          <h4 className="fw-bold mb-0 font-display">{title}</h4>
          {subtitle && <p className="text-ink-soft mb-0" style={{ fontSize: '0.9rem' }}>{subtitle}</p>}
        </div>
      </div>
      <div className="d-flex align-items-center gap-2 gap-md-3">
        <div className="d-none d-md-flex align-items-center gap-2 surface-card px-3 py-2" style={{ minWidth: 220 }}>
          <Search size={16} className="text-ink-faint" />
          <input className="border-0 flex-grow-1" style={{ outline: 'none', fontSize: '0.85rem', background: 'transparent' }} placeholder="Search transactions, loans..." />
        </div>
        <button className="btn btn-light rounded-circle p-2 position-relative">
          <Bell size={18} />
          <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)' }} />
        </button>
        <div className="d-flex align-items-center justify-content-center fw-bold" style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--gradient-primary)', color: '#fff', fontSize: '0.85rem' }}>
          {user.avatarInitials}
        </div>
      </div>
    </div>
  );
}
