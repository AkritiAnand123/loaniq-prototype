import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FinancialHealthAnalyzer from './pages/FinancialHealthAnalyzer';
import LoanEligibility from './pages/LoanEligibility';
import AccountabilityScore from './pages/AccountabilityScore';
import GoalVerification from './pages/GoalVerification';
import AIAdvisor from './pages/AIAdvisor';
import AlternativeCreditScore from './pages/AlternativeCreditScore';
import BankStatementAnalyzer from './pages/BankStatementAnalyzer';
import DefaultPrediction from './pages/DefaultPrediction';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/financial-health" element={<FinancialHealthAnalyzer />} />
        <Route path="/loan-eligibility" element={<LoanEligibility />} />
        <Route path="/accountability-score" element={<AccountabilityScore />} />
        <Route path="/goal-verification" element={<GoalVerification />} />
        <Route path="/ai-advisor" element={<AIAdvisor />} />
        <Route path="/alternative-credit" element={<AlternativeCreditScore />} />
        <Route path="/bank-statement" element={<BankStatementAnalyzer />} />
        <Route path="/default-prediction" element={<DefaultPrediction />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
