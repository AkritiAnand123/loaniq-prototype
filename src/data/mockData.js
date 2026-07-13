export const user = {
  name: 'Ananya Sharma',
  email: 'ananya.sharma@gmail.com',
  phone: '+91 98765 43210',
  city: 'Patna, Bihar',
  memberSince: 'March 2024',
  occupation: 'Senior Analyst, TechNova Pvt Ltd',
  pan: 'ANDPS1234K',
  avatarInitials: 'AS',
};

export const scores = {
  financialHealth: 78,
  accountability: 82,
  altCredit: 741, // out of 900
  approvalProbability: 87,
  defaultProbability: 9,
};

export const monthlySpending = [
  { month: 'Feb', spend: 32500, income: 68000 },
  { month: 'Mar', spend: 35200, income: 68000 },
  { month: 'Apr', spend: 29800, income: 71000 },
  { month: 'May', spend: 38900, income: 71000 },
  { month: 'Jun', spend: 31200, income: 74000 },
  { month: 'Jul', spend: 27650, income: 74000 },
];

export const savingsTrend = [
  { month: 'Feb', savings: 12400 },
  { month: 'Mar', savings: 14100 },
  { month: 'Apr', savings: 18900 },
  { month: 'May', savings: 15200 },
  { month: 'Jun', savings: 21800 },
  { month: 'Jul', savings: 26300 },
];

export const spendCategories = [
  { name: 'Housing & Rent', value: 12000, color: '#2563EB' },
  { name: 'Groceries', value: 5400, color: '#06B6D4' },
  { name: 'Utilities', value: 2200, color: '#22C55E' },
  { name: 'Transport', value: 3100, color: '#F59E0B' },
  { name: 'Subscriptions', value: 1450, color: '#8B5CF6' },
  { name: 'Dining Out', value: 3500, color: '#EF4444' },
];

export const recentTransactions = [
  { id: 1, name: 'Salary Credit — TechNova Pvt Ltd', date: '01 Jul 2026', amount: 74000, type: 'credit' },
  { id: 2, name: 'HDFC Home Loan EMI', date: '03 Jul 2026', amount: -14200, type: 'debit' },
  { id: 3, name: 'Zomato', date: '04 Jul 2026', amount: -680, type: 'debit' },
  { id: 4, name: 'UPI — Swiggy Instamart', date: '05 Jul 2026', amount: -1240, type: 'debit' },
  { id: 5, name: 'Electricity Bill — NBPDCL', date: '06 Jul 2026', amount: -2150, type: 'debit' },
  { id: 6, name: 'Mutual Fund SIP — Parag Parikh', date: '07 Jul 2026', amount: -5000, type: 'debit' },
  { id: 7, name: 'RD Interest Credit', date: '07 Jul 2026', amount: 340, type: 'credit' },
];

export const loanProgress = {
  loanType: 'Home Renovation Loan',
  principal: 500000,
  disbursed: 500000,
  repaid: 187500,
  tenureMonths: 36,
  monthsPaid: 13,
  nextEmiDate: '03 Aug 2026',
  emiAmount: 14200,
};

export const aiRecommendations = [
  {
    title: 'Reduce dining-out spend by ₹1,200/month',
    detail: 'You could redirect this to your SIP and improve your savings ratio by 4% in 3 months.',
    impact: '+4% Financial Health',
    tone: 'success',
  },
  {
    title: 'Consider a shorter loan tenure',
    detail: 'A 30-month tenure instead of 36 could reduce total interest by ₹9,800 given your cash flow.',
    impact: 'Save ₹9,800',
    tone: 'info',
  },
  {
    title: 'Set up auto-pay for utility bills',
    detail: 'Two late payments in the last 6 months are slightly impacting your Accountability Score.',
    impact: '+3 Accountability pts',
    tone: 'warning',
  },
];

export const loanEligibility = {
  affordableEmi: 18600,
  maxLoanAmount: 620000,
  recommendedTenure: 36,
  riskCategory: 'Low-Moderate Risk',
  approvalProbability: 87,
  interestRateRange: '11.5% – 13.2% p.a.',
};

export const loanComparisons = [
  { lender: 'LoanIQ Partner Bank A', rate: '11.5%', tenure: '36 mo', emi: 18600, processingFee: '0.5%', badge: 'Best Match' },
  { lender: 'LoanIQ Partner NBFC B', rate: '12.4%', tenure: '30 mo', emi: 21850, processingFee: '1%', badge: 'Fastest Disbursal' },
  { lender: 'LoanIQ Partner Bank C', rate: '13.2%', tenure: '48 mo', emi: 15200, processingFee: '0.75%', badge: 'Lowest EMI' },
];

export const eligibilityFactors = [
  { factor: 'Income Stability', score: 88 },
  { factor: 'Debt-to-Income Ratio', score: 74 },
  { factor: 'Savings Consistency', score: 81 },
  { factor: 'Repayment History', score: 90 },
  { factor: 'Alternative Credit Signals', score: 76 },
];

export const accountability = {
  responsibilityMeter: 82,
  savingsConsistency: 86,
  spendingDiscipline: 74,
  emiHistoryOnTime: 96,
  billPaymentOnTime: 88,
  history: [
    { label: 'Home Loan EMI', status: 'On-time', streak: '13/13 months' },
    { label: 'Electricity Bill', status: '1 late (Apr)', streak: '11/12 months' },
    { label: 'Broadband Bill', status: 'On-time', streak: '18/18 months' },
    { label: 'Credit Card Bill', status: 'On-time', streak: '24/24 months' },
  ],
};

export const goalCategories = [
  { id: 'education', label: 'Education', icon: 'GraduationCap', desc: 'Tuition, courses, study abroad', color: '#2563EB' },
  { id: 'medical', label: 'Medical', icon: 'HeartPulse', desc: 'Treatment & emergency care', color: '#EF4444' },
  { id: 'business', label: 'Business', icon: 'Briefcase', desc: 'Working capital & expansion', color: '#F59E0B' },
  { id: 'agriculture', label: 'Agriculture', icon: 'Sprout', desc: 'Seeds, equipment, irrigation', color: '#22C55E' },
  { id: 'home', label: 'Home Improvement', icon: 'Home', desc: 'Renovation & repairs', color: '#06B6D4' },
  { id: 'vehicle', label: 'Vehicle', icon: 'Car', desc: 'Two-wheeler or car purchase', color: '#8B5CF6' },
  { id: 'emergency', label: 'Emergency', icon: 'ShieldAlert', desc: 'Unplanned urgent needs', color: '#F97316' },
  { id: 'luxury', label: 'Luxury', icon: 'Gem', desc: 'Discretionary big purchases', color: '#EC4899' },
];

export const altCredit = {
  score: 741,
  trustScore: 84,
  upiConsistency: 91,
  cashFlowStability: 78,
  utilityPaymentConsistency: 88,
  financialStabilityIndex: 80,
  upiVolume: [
    { month: 'Feb', txns: 142 },
    { month: 'Mar', txns: 158 },
    { month: 'Apr', txns: 131 },
    { month: 'May', txns: 167 },
    { month: 'Jun', txns: 149 },
    { month: 'Jul', txns: 173 },
  ],
};

export const bankStatement = {
  detectedSalary: 74000,
  salaryConsistency: '6/6 months on the 1st',
  cashFlow: [
    { month: 'Feb', inflow: 68000, outflow: 55600 },
    { month: 'Mar', inflow: 68000, outflow: 53900 },
    { month: 'Apr', inflow: 71000, outflow: 52100 },
    { month: 'May', inflow: 71000, outflow: 55800 },
    { month: 'Jun', inflow: 74000, outflow: 52200 },
    { month: 'Jul', inflow: 74000, outflow: 47700 },
  ],
  subscriptions: [
    { name: 'Netflix', amount: 649, cadence: 'Monthly' },
    { name: 'Spotify Premium', amount: 119, cadence: 'Monthly' },
    { name: 'Amazon Prime', amount: 1499, cadence: 'Yearly' },
    { name: 'Google One', amount: 210, cadence: 'Monthly' },
  ],
  fraudAlerts: [
    { label: 'Unrecognized POS terminal in a new city', severity: 'low', date: '22 Jun 2026' },
  ],
};

export const defaultPrediction = {
  probability: 9,
  riskLevel: 'Low Risk',
  confidence: 92,
  featureImportance: [
    { feature: 'Repayment History', weight: 32 },
    { feature: 'Debt-to-Income Ratio', weight: 24 },
    { feature: 'Savings Consistency', weight: 18 },
    { feature: 'UPI Cash Flow Stability', weight: 14 },
    { feature: 'Utility Payment Record', weight: 12 },
  ],
};

export const testimonials = [
  {
    name: 'Rohit Verma',
    role: 'Small Business Owner, Patna',
    quote: 'LoanIQ showed me exactly why I was rejected before and what to fix. Got approved in 3 weeks after improving my score.',
  },
  {
    name: 'Priya Nair',
    role: 'Freelance Designer, Kochi',
    quote: 'As someone without a formal credit history, the alternative credit score finally gave me a fair shot.',
  },
  {
    name: 'Karthik Iyer',
    role: 'Farmer, Coimbatore',
    quote: 'The agriculture goal verification made the whole process feel like it was actually built for people like me.',
  },
];

export const faqs = [
  { q: 'How does LoanIQ calculate my Financial Health Score?', a: 'We analyze your income, expenses, savings ratio, and EMI obligations against RBI-aligned benchmarks to generate a score out of 100.' },
  { q: 'Is my bank statement data safe?', a: 'Yes. Statements are processed with bank-grade AES-256 encryption and are never shared with third parties without consent.' },
  { q: 'What is an Alternative Credit Score?', a: 'It uses UPI transactions, utility payments, and cash flow patterns to assess creditworthiness for users with thin credit files.' },
  { q: 'Does checking my eligibility affect my credit score?', a: 'No. LoanIQ uses a soft-check that never impacts your official credit bureau score.' },
];
