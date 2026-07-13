import React, { useState } from 'react';
import Sidebar from './Sidebar';
import AppTopbar from './AppTopbar';
import { FAB } from './Layout';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AppLayout({ title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="app-shell d-flex position-relative" style={{ overflowX: 'hidden' }}>
      <div className="floating-orb" style={{ width: 320, height: 320, background: '#2563EB', top: -80, right: -80 }} />
      <div className="floating-orb" style={{ width: 260, height: 260, background: '#06B6D4', bottom: 0, left: -60 }} />

      <Sidebar show={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="app-main flex-grow-1 p-3 p-md-4" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <AppTopbar title={title} subtitle={subtitle} onMenuClick={() => setSidebarOpen(true)} />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>

      <FAB onClick={() => navigate('/ai-advisor')} />

      <style>{`
        .app-main { margin-left: 0; }
        @media (min-width: 992px) {
          .app-main { margin-left: 250px; }
        }
      `}</style>
    </div>
  );
}
