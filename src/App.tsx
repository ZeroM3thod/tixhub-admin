import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Users,
  Ticket,
  ArrowDownCircle,
  ArrowUpCircle,
  Disc,
  Share2,
  Award,
  Settings,
  Search,
  CheckCircle2,
  Eye,
  Edit3,
  Plus,
  ShieldCheck,
  Wallet,
  AlertTriangle,
  X,
  Lock,
  Unlock,
  Layers,
  Menu
} from 'lucide-react';

// ==========================================
// INITIAL MOCK DATA FOR FULL ADMIN CONTROL
// ==========================================

const INITIAL_TICKET_PACKAGES = [
  { id: 't1', name: 'Metro Tix', price: 500, profitPercent: 5, dailyIncome: 25, validityDays: 30, status: 'active', totalSold: 142, activeHolders: 118 },
  { id: 't2', name: 'Express Tix', price: 1000, profitPercent: 5, dailyIncome: 50, validityDays: 30, status: 'active', totalSold: 98, activeHolders: 84 },
  { id: 't3', name: 'Business Tix', price: 1500, profitPercent: 6, dailyIncome: 90, validityDays: 30, status: 'active', totalSold: 64, activeHolders: 59 },
  { id: 't4', name: 'Executive Tix', price: 2000, profitPercent: 6, dailyIncome: 120, validityDays: 30, status: 'active', totalSold: 51, activeHolders: 47 },
  { id: 't5', name: 'First Class Tix', price: 5000, profitPercent: 7, dailyIncome: 350, validityDays: 30, status: 'active', totalSold: 29, activeHolders: 26 },
  { id: 't6', name: 'Royal Charter', price: 10000, profitPercent: 7, dailyIncome: 700, validityDays: 30, status: 'active', totalSold: 14, activeHolders: 13 },
  { id: 't7', name: 'Imperial Jet', price: 25000, profitPercent: 8, dailyIncome: 2000, validityDays: 30, status: 'active', totalSold: 6, activeHolders: 6 },
  { id: 't8', name: 'Prestige Golden', price: 100000, profitPercent: 8, dailyIncome: 8000, validityDays: 30, status: 'active', totalSold: 2, activeHolders: 2 },
];

const INITIAL_USERS = [
  {
    id: 'USR-1001',
    name: 'আরিফুর রহমান',
    phone: '01712345678',
    email: 'arifur.tix@gmail.com',
    referCode: 'TIX789',
    referredBy: 'ADMIN',
    joinDate: '২০২৬-১১-১৫',
    status: 'active',
    balance: 2450,
    totalDeposit: 8500,
    totalWithdraw: 4200,
    spinsAvailable: 3,
    walletInfo: { method: 'bKash', number: '01712345678' },
    ticketsOwned: [
      { serial: '#TIX-88210', name: 'Business Tix', price: 1500, dailyIncome: 90, buyDate: '২০২৬-১১-২০', daysLeft: 13, status: 'active' },
      { serial: '#TIX-91044', name: 'First Class Tix', price: 5000, dailyIncome: 350, buyDate: '২০২৬-১১-২৮', daysLeft: 21, status: 'active' },
      { serial: '#TIX-94512', name: 'Express Tix', price: 1000, dailyIncome: 50, buyDate: '২০২৬-১২-০২', daysLeft: 25, status: 'active' },
    ],
    referStats: {
      level1: {
        totalMembers: 8,
        activeMembers: 6,
        totalDeposit: 18500,
        members: [
          { name: 'সাকিব আল হাসান', phone: '01811223344', deposit: 5000, ticket: 'First Class Tix', active: true },
          { name: 'তানজিলা আক্তার', phone: '01922334455', deposit: 2000, ticket: 'Executive Tix', active: true },
          { name: 'মেহেদী হাসান', phone: '01633445566', deposit: 1500, ticket: 'Business Tix', active: true },
          { name: 'নুসরাত জাহান', phone: '01544556677', deposit: 10000, ticket: 'Royal Charter', active: true },
          { name: 'রাকিবুল ইসলাম', phone: '01755667788', deposit: 0, ticket: 'কোনো টিকিট নেই', active: false },
        ]
      },
      level2: {
        totalMembers: 14,
        activeMembers: 9,
        totalDeposit: 24000,
        members: [
          { name: 'ফাহিম শাহরিয়ার', phone: '01899887766', deposit: 5000, ticket: 'First Class Tix', active: true },
          { name: 'সুমাইয়া ইসলাম', phone: '01766554433', deposit: 1500, ticket: 'Business Tix', active: true },
          { name: 'জাহিদুল হক', phone: '01911002233', deposit: 500, ticket: 'Metro Tix', active: true },
        ]
      },
      level3: {
        totalMembers: 22,
        activeMembers: 12,
        totalDeposit: 19500,
        members: [
          { name: 'নাঈম আহমেদ', phone: '01677889900', deposit: 2000, ticket: 'Executive Tix', active: true },
          { name: 'রিফাত হোসেন', phone: '01588990011', deposit: 1000, ticket: 'Express Tix', active: true },
        ]
      }
    }
  },
  {
    id: 'USR-1002',
    name: 'নুসরাত জাহান',
    phone: '01544556677',
    email: 'nusrat.jahan@gmail.com',
    referCode: 'TIX452',
    referredBy: 'TIX789',
    joinDate: '২০২৬-১১-১৮',
    status: 'active',
    balance: 4890,
    totalDeposit: 12000,
    totalWithdraw: 6500,
    spinsAvailable: 5,
    walletInfo: { method: 'Nagad', number: '01544556677' },
    ticketsOwned: [
      { serial: '#TIX-90112', name: 'Royal Charter', price: 10000, dailyIncome: 700, buyDate: '২০২৬-১১-২৫', daysLeft: 18, status: 'active' },
      { serial: '#TIX-93201', name: 'Executive Tix', price: 2000, dailyIncome: 120, buyDate: '২০২৬-১২-০১', daysLeft: 24, status: 'active' },
    ],
    referStats: {
      level1: {
        totalMembers: 5,
        activeMembers: 4,
        totalDeposit: 11500,
        members: [
          { name: 'সাদিয়া আফরিন', phone: '01711009988', deposit: 5000, ticket: 'First Class Tix', active: true },
          { name: 'কামরুল হাসান', phone: '01822009988', deposit: 1500, ticket: 'Business Tix', active: true },
        ]
      },
      level2: {
        totalMembers: 7,
        activeMembers: 5,
        totalDeposit: 8500,
        members: [
          { name: 'আশিকুর রহমান', phone: '01933009988', deposit: 2000, ticket: 'Executive Tix', active: true },
        ]
      },
      level3: {
        totalMembers: 4,
        activeMembers: 2,
        totalDeposit: 3000,
        members: [
          { name: 'তৌহিদুল ইসলাম', phone: '01644009988', deposit: 1500, ticket: 'Business Tix', active: true },
        ]
      }
    }
  },
  {
    id: 'USR-1003',
    name: 'তানভীর আহমেদ',
    phone: '01987654321',
    email: 'tanvir.ahmed@gmail.com',
    referCode: 'TIX910',
    referredBy: 'TIX452',
    joinDate: '২০২৬-১১-২৪',
    status: 'suspended',
    balance: 320,
    totalDeposit: 500,
    totalWithdraw: 0,
    spinsAvailable: 0,
    walletInfo: { method: 'bKash', number: '01987654321' },
    ticketsOwned: [
      { serial: '#TIX-85401', name: 'Metro Tix', price: 500, dailyIncome: 25, buyDate: '২০২৬-১১-২৪', daysLeft: 17, status: 'active' },
    ],
    referStats: {
      level1: { totalMembers: 2, activeMembers: 0, totalDeposit: 0, members: [] },
      level2: { totalMembers: 0, activeMembers: 0, totalDeposit: 0, members: [] },
      level3: { totalMembers: 0, activeMembers: 0, totalDeposit: 0, members: [] },
    }
  }
];

const INITIAL_DEPOSITS = [
  {
    id: 'DEP-9041',
    userId: 'USR-1001',
    userName: 'আরিফুর রহমান',
    phone: '01712345678',
    method: 'bKash',
    senderNumber: '01712345678',
    trxId: 'BKH98A72KL',
    amount: 5000,
    time: 'আজ, দুপুর ২:১৫ PM',
    status: 'pending'
  },
  {
    id: 'DEP-9040',
    userId: 'USR-1002',
    userName: 'নুসরাত জাহান',
    phone: '01544556677',
    method: 'Nagad',
    senderNumber: '01544556677',
    trxId: 'NGD44109XP',
    amount: 2000,
    time: 'আজ, দুপুর ১:০৫ PM',
    status: 'pending'
  },
  {
    id: 'DEP-9039',
    userId: 'USR-1001',
    userName: 'আরিফুর রহমান',
    phone: '01712345678',
    method: 'bKash',
    senderNumber: '01712345678',
    trxId: 'BKH77120MM',
    amount: 1500,
    time: 'গতকাল, বিকাল ৫:৪০ PM',
    status: 'approved'
  }
];

const INITIAL_WITHDRAWALS = [
  {
    id: 'WTH-5082',
    userId: 'USR-1002',
    userName: 'নুসরাত জাহান',
    phone: '01544556677',
    method: 'Nagad',
    accountNumber: '01544556677',
    amount: 2000,
    feePercent: 8,
    feeAmount: 160,
    netPayable: 1840,
    time: 'আজ, দুপুর ৩:১০ PM',
    status: 'pending'
  },
  {
    id: 'WTH-5081',
    userId: 'USR-1001',
    userName: 'আরিফুর রহমান',
    phone: '01712345678',
    method: 'bKash',
    accountNumber: '01712345678',
    amount: 1200,
    feePercent: 8,
    feeAmount: 96,
    netPayable: 1104,
    time: 'আজ, দুপুর ১২:৩০ PM',
    status: 'pending'
  },
  {
    id: 'WTH-5080',
    userId: 'USR-1001',
    userName: 'আরিফুর রহমান',
    phone: '01712345678',
    method: 'bKash',
    accountNumber: '01712345678',
    amount: 3000,
    feePercent: 8,
    feeAmount: 240,
    netPayable: 2760,
    time: 'গতকাল, সন্ধ্যা ৬:১৫ PM',
    status: 'approved'
  }
];

const INITIAL_SPIN_SEGMENTS = [
  { id: 's1', label: '৳10 Cash', amount: 10, probability: 35, color: '#3b82f6' },
  { id: 's2', label: '৳25 Cash', amount: 25, probability: 25, color: '#10b981' },
  { id: 's3', label: '৳50 Cash', amount: 50, probability: 18, color: '#f59e0b' },
  { id: 's4', label: '৳100 Cash', amount: 100, probability: 10, color: '#8b5cf6' },
  { id: 's5', label: '৳200 Cash', amount: 200, probability: 6, color: '#ec4899' },
  { id: 's6', label: '৳500 Jackpot', amount: 500, probability: 3, color: '#ef4444' },
  { id: 's7', label: '৳5 Bonus', amount: 5, probability: 2, color: '#64748b' },
  { id: 's8', label: '৳1,000 Mega', amount: 1000, probability: 1, color: '#eab308' },
];

const INITIAL_REFER_CONFIG = {
  noCommissionOnDeposit: true,
  triggerOn: 'ticket_purchase',
  levels: [
    { level: 1, title: 'Level 1 (Direct Refer)', commissionPercent: 5, giveSpin: true, spinCount: 1 },
    { level: 2, title: 'Level 2 (2nd Generation)', commissionPercent: 3, giveSpin: true, spinCount: 1 },
    { level: 3, title: 'Level 3 (3rd Generation)', commissionPercent: 1, giveSpin: true, spinCount: 1 },
  ]
};

const INITIAL_SALARY_MILESTONES = [
  { id: 'sal1', title: 'Starter Leader', requiredActiveMembers: 5, requiredTeamDeposit: 5000, rewardAmount: 300, claimedCount: 42 },
  { id: 'sal2', title: 'Bronze Manager', requiredActiveMembers: 15, requiredTeamDeposit: 20000, rewardAmount: 1200, claimedCount: 19 },
  { id: 'sal3', title: 'Silver Director', requiredActiveMembers: 35, requiredTeamDeposit: 50000, rewardAmount: 3500, claimedCount: 8 },
  { id: 'sal4', title: 'Gold Ambassador', requiredActiveMembers: 75, requiredTeamDeposit: 120000, rewardAmount: 10000, claimedCount: 3 },
  { id: 'sal5', title: 'Royal Crown VIP', requiredActiveMembers: 150, requiredTeamDeposit: 300000, rewardAmount: 30000, claimedCount: 1 },
];

const INITIAL_DAILY_TARGETS = [
  { id: 'dt1', title: 'ডেইলি ১ জন অ্যাক্টিভ রেফার', targetCount: 1, rewardCash: 50, rewardSpins: 1, active: true },
  { id: 'dt2', title: 'ডেইলি ৩ জন অ্যাক্টিভ রেফার', targetCount: 3, rewardCash: 180, rewardSpins: 2, active: true },
  { id: 'dt3', title: 'ডেইলি ৫ জন অ্যাক্টিভ রেফার', targetCount: 5, rewardCash: 350, rewardSpins: 3, active: true },
  { id: 'dt4', title: 'ডেইলি ১০ জন অ্যাক্টিভ রেফার', targetCount: 10, rewardCash: 800, rewardSpins: 5, active: true },
];

// ==========================================
// MAIN STANDALONE MOBILE-OPTIMIZED ADMIN PANEL
// ==========================================

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Core States
  const [users, setUsers] = useState(INITIAL_USERS);
  const [ticketPackages, setTicketPackages] = useState(INITIAL_TICKET_PACKAGES);
  const [deposits, setDeposits] = useState(INITIAL_DEPOSITS);
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [spinSegments, setSpinSegments] = useState(INITIAL_SPIN_SEGMENTS);
  const [referConfig, setReferConfig] = useState(INITIAL_REFER_CONFIG);
  const [salaryMilestones, setSalaryMilestones] = useState(INITIAL_SALARY_MILESTONES);
  const [dailyTargets, setDailyTargets] = useState(INITIAL_DAILY_TARGETS);

  // Platform Settings State
  const [platformSettings, setPlatformSettings] = useState({
    minWithdraw: 200,
    withdrawMultiple: 100,
    withdrawFeePercent: 8,
    withdrawStartTime: '11:00 AM',
    withdrawEndTime: '07:00 PM',
    bkashAgent: '01700-112233',
    nagadAgent: '01800-445566',
    rocketAgent: '01900-778899',
    telegramSupport: 'https://t.me/TixHubOfficialSupport',
    maintenanceMode: false
  });

  // Search & Filter States
  const [userSearch, setUserSearch] = useState('');
  const [selectedUserModal, setSelectedUserModal] = useState(null);
  const [userModalLevelTab, setUserModalLevelTab] = useState('level1');
  const [balanceAdjustInput, setBalanceAdjustInput] = useState('');
  const [spinAdjustInput, setSpinAdjustInput] = useState('');

  // Ticket Package Modal / Filter States
  const [selectedPackageBuyersModal, setSelectedPackageBuyersModal] = useState(null);
  const [editingPackage, setEditingPackage] = useState(null);
  const [newPackageForm, setNewPackageForm] = useState({ name: '', price: '', profitPercent: '', validityDays: 30 });
  const [showAddPackageForm, setShowAddPackageForm] = useState(false);

  // Deposit & Withdraw Filters
  const [depositFilter, setDepositFilter] = useState('all');
  const [withdrawFilter, setWithdrawFilter] = useState('all');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // ==========================================
  // COMPUTED METRICS
  // ==========================================
  const dashboardStats = useMemo(() => {
    const totalUsers = users.length;
    const totalUserBalance = users.reduce((sum, u) => sum + u.balance, 0);
    const totalApprovedDeposit = deposits.filter(d => d.status === 'approved').reduce((s, d) => s + d.amount, 0) + 21000;
    const totalApprovedWithdraw = withdrawals.filter(w => w.status === 'approved').reduce((s, w) => s + w.amount, 0) + 10700;
    const pendingDepositsCount = deposits.filter(d => d.status === 'pending').length;
    const pendingWithdrawalsCount = withdrawals.filter(w => w.status === 'pending').length;
    const totalActiveTickets = ticketPackages.reduce((s, t) => s + t.activeHolders, 0);
    return {
      totalUsers,
      totalUserBalance,
      totalApprovedDeposit,
      totalApprovedWithdraw,
      pendingDepositsCount,
      pendingWithdrawalsCount,
      totalActiveTickets
    };
  }, [users, deposits, withdrawals, ticketPackages]);

  const totalSpinProbability = useMemo(() => {
    return spinSegments.reduce((sum, seg) => sum + Number(seg.probability || 0), 0);
  }, [spinSegments]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      u =>
        u.name.toLowerCase().includes(q) ||
        u.phone.includes(q) ||
        u.id.toLowerCase().includes(q) ||
        u.referCode.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  // ==========================================
  // HANDLERS
  // ==========================================
  const handleToggleUserStatus = (userId) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id !== userId) return u;
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        if (selectedUserModal?.id === userId) {
          setSelectedUserModal({ ...u, status: nextStatus });
        }
        showToast(`${u.name}-এর অ্যাকাউন্ট ${nextStatus === 'active' ? 'Active' : 'Suspended'} করা হয়েছে`);
        return { ...u, status: nextStatus };
      })
    );
  };

  const handleAdjustUserBalance = (userId, type) => {
    const amt = Number(balanceAdjustInput);
    if (!amt || amt <= 0) {
      showToast('সঠিক টাকার পরিমাণ লিখুন', 'error');
      return;
    }
    setUsers(prev =>
      prev.map(u => {
        if (u.id !== userId) return u;
        const nextBal = type === 'add' ? u.balance + amt : Math.max(0, u.balance - amt);
        const updated = { ...u, balance: nextBal };
        if (selectedUserModal?.id === userId) setSelectedUserModal(updated);
        return updated;
      })
    );
    setBalanceAdjustInput('');
    showToast(`ব্যালেন্স ${type === 'add' ? 'যোগ' : 'কর্তন'} করা হয়েছে (৳${amt})`);
  };

  const handleAdjustUserSpins = (userId, type) => {
    const cnt = Number(spinAdjustInput);
    if (!cnt || cnt <= 0) {
      showToast('সঠিক স্পিন সংখ্যা লিখুন', 'error');
      return;
    }
    setUsers(prev =>
      prev.map(u => {
        if (u.id !== userId) return u;
        const nextSpins = type === 'add' ? u.spinsAvailable + cnt : Math.max(0, u.spinsAvailable - cnt);
        const updated = { ...u, spinsAvailable: nextSpins };
        if (selectedUserModal?.id === userId) setSelectedUserModal(updated);
        return updated;
      })
    );
    setSpinAdjustInput('');
    showToast(`ইউজার স্পিন ${type === 'add' ? 'যোগ' : 'কমানো'} হয়েছে (${cnt} টি)`);
  };

  const handleSaveEditedPackage = () => {
    if (!editingPackage) return;
    const price = Number(editingPackage.price);
    const profitPercent = Number(editingPackage.profitPercent);
    const dailyIncome = Math.round((price * profitPercent) / 100);
    setTicketPackages(prev =>
      prev.map(pkg =>
        pkg.id === editingPackage.id
          ? { ...editingPackage, price, profitPercent, dailyIncome, validityDays: Number(editingPackage.validityDays) }
          : pkg
      )
    );
    setEditingPackage(null);
    showToast(`${editingPackage.name} প্যাকেজ আপডেট হয়েছে`);
  };

  const handleCreateNewPackage = (e) => {
    e.preventDefault();
    const price = Number(newPackageForm.price);
    const profitPercent = Number(newPackageForm.profitPercent);
    if (!newPackageForm.name || price <= 0 || profitPercent <= 0) {
      showToast('টিকিটের নাম, মূল্য ও প্রফিট % সঠিকভাবে দিন', 'error');
      return;
    }
    const created = {
      id: `t-${Date.now()}`,
      name: newPackageForm.name,
      price,
      profitPercent,
      dailyIncome: Math.round((price * profitPercent) / 100),
      validityDays: Number(newPackageForm.validityDays) || 30,
      status: 'active',
      totalSold: 0,
      activeHolders: 0
    };
    setTicketPackages(prev => [...prev, created]);
    setNewPackageForm({ name: '', price: '', profitPercent: '', validityDays: 30 });
    setShowAddPackageForm(false);
    showToast(`নতুন টিকিট "${created.name}" যুক্ত হয়েছে`);
  };

  const handleTogglePackageStatus = (pkgId) => {
    setTicketPackages(prev =>
      prev.map(p => (p.id === pkgId ? { ...p, status: p.status === 'active' ? 'disabled' : 'active' } : p))
    );
    showToast('টিকিট স্ট্যাটাস পরিবর্তন হয়েছে');
  };

  const handleDepositAction = (depId, action) => {
    const target = deposits.find(d => d.id === depId);
    if (!target || target.status !== 'pending') return;

    setDeposits(prev => prev.map(d => (d.id === depId ? { ...d, status: action } : d)));
    if (action === 'approved') {
      setUsers(prev =>
        prev.map(u =>
          u.id === target.userId
            ? { ...u, balance: u.balance + target.amount, totalDeposit: u.totalDeposit + target.amount }
            : u
        )
      );
      showToast(`ডিপোজিট ${depId} অ্যাপ্রুভ হয়েছে (টিকিট কিনলে রেফার কমিশন যুক্ত হবে)`);
    } else {
      showToast(`ডিপোজিট ${depId} রিজেক্ট করা হয়েছে`, 'error');
    }
  };

  const handleWithdrawAction = (wthId, action) => {
    const target = withdrawals.find(w => w.id === wthId);
    if (!target || target.status !== 'pending') return;

    setWithdrawals(prev => prev.map(w => (w.id === wthId ? { ...w, status: action } : w)));
    if (action === 'approved') {
      setUsers(prev =>
        prev.map(u =>
          u.id === target.userId
            ? { ...u, totalWithdraw: u.totalWithdraw + target.amount }
            : u
        )
      );
      showToast(`উইথড্র ${wthId} অ্যাপ্রুভ হয়েছে (নেট পেমেন্ট: ৳${target.netPayable})`);
    } else {
      setUsers(prev =>
        prev.map(u =>
          u.id === target.userId
            ? { ...u, balance: u.balance + target.amount + target.feeAmount }
            : u
        )
      );
      showToast(`উইথড্র ${wthId} রিজেক্ট ও ব্যালেন্স ফেরত দেওয়া হয়েছে`, 'error');
    }
  };

  const handleUpdateSpinSegment = (id, field, value) => {
    setSpinSegments(prev =>
      prev.map(seg => (seg.id === id ? { ...seg, [field]: field === 'label' ? value : Number(value) } : seg))
    );
  };

  const handleUpdateReferLevel = (levelNum, field, value) => {
    setReferConfig(prev => ({
      ...prev,
      levels: prev.levels.map(lvl =>
        lvl.level === levelNum ? { ...lvl, [field]: value } : lvl
      )
    }));
  };

  const handleUpdateSalaryMilestone = (id, field, value) => {
    setSalaryMilestones(prev =>
      prev.map(m => (m.id === id ? { ...m, [field]: field === 'title' ? value : Number(value) } : m))
    );
  };

  const handleUpdateDailyTarget = (id, field, value) => {
    setDailyTargets(prev =>
      prev.map(t => (t.id === id ? { ...t, [field]: field === 'title' || field === 'active' ? value : Number(value) } : t))
    );
  };

  const NAV_ITEMS = [
    { id: 'dashboard', shortLabel: 'ড্যাশবোর্ড', label: 'ড্যাশবোর্ড ওভারভিউ', icon: LayoutDashboard },
    { id: 'users', shortLabel: 'ইউজার', label: 'ইউজার ম্যানেজমেন্ট', icon: Users, badge: users.length },
    { id: 'tickets', shortLabel: 'টিকিট', label: 'টিকিট প্যাকেজ ও হোল্ডার', icon: Ticket, badge: ticketPackages.length },
    { id: 'deposits', shortLabel: 'ডিপোজিট', label: 'ডিপোজিট ম্যানেজমেন্ট', icon: ArrowDownCircle, badge: dashboardStats.pendingDepositsCount, badgeColor: 'bg-amber-500 text-slate-950' },
    { id: 'withdrawals', shortLabel: 'উইথড্র', label: 'উইথড্র ম্যানেজমেন্ট', icon: ArrowUpCircle, badge: dashboardStats.pendingWithdrawalsCount, badgeColor: 'bg-rose-500 text-white' },
    { id: 'spin', shortLabel: 'স্পিন %', label: 'স্পিন হুইল ও চান্স %', icon: Disc },
    { id: 'refer', shortLabel: 'রেফার %', label: 'রেফার কমিশন ও স্পিন সেটিং', icon: Share2 },
    { id: 'salary', shortLabel: 'স্যালারি', label: 'টিম স্যালারি ও ডেইলি টার্গেট', icon: Award },
    { id: 'settings', shortLabel: 'সেটিংস', label: 'সিস্টেম ও পেমেন্ট সেটিংস', icon: Settings },
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 font-sans flex flex-col lg:flex-row">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-16 left-3 right-3 sm:left-auto sm:right-4 z-50 sm:max-w-sm">
          <div
            className={`px-4 py-3 rounded-2xl shadow-2xl border flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/60 text-rose-200'
                : 'bg-emerald-950/95 border-emerald-500/60 text-emerald-200'
            }`}
          >
            {toast.type === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MOBILE STICKY HEADER & QUICK HORIZONTAL PILL BAR (< lg)        */}
      {/* ============================================================== */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-800">
        <div className="px-3.5 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-amber-400 active:scale-95"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-sm">
                TH
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm text-white">TixHub</span>
                  <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Admin
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 leading-none mt-0.5">মোবাইল কন্ট্রোল প্যানেল</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleSelectTab('deposits')}
              className="px-2 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-bold"
            >
              Dep ({dashboardStats.pendingDepositsCount})
            </button>
            <button
              onClick={() => handleSelectTab('withdrawals')}
              className="px-2 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[11px] font-bold"
            >
              Wth ({dashboardStats.pendingWithdrawalsCount})
            </button>
          </div>
        </div>

        {/* One-Thumb Horizontal Scrollable Tabs for Mobile */}
        <div className="px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition active:scale-95 ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.shortLabel}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-slate-950 text-amber-400' : item.badgeColor || 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[82vw] bg-[#0B1120] border-r border-slate-800 h-full flex flex-col p-4 z-10 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black">
                  TH
                </div>
                <div>
                  <h2 className="font-extrabold text-white text-base">TixHub Admin</h2>
                  <p className="text-[11px] text-emerald-400">● Super Admin Access</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="py-3 space-y-1 flex-1">
              {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                      isActive
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* DESKTOP SIDEBAR NAVIGATION (lg+)                               */}
      {/* ============================================================== */}
      <aside className="hidden lg:flex w-72 bg-[#0B1120] border-r border-slate-800/80 flex-col shrink-0">
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-black text-xl">
              TH
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg tracking-tight text-white">TixHub</h1>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  Admin
                </span>
              </div>
              <p className="text-xs text-slate-400">মাস্টার কন্ট্রোল প্যানেল</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </div>
        </div>

        <nav className="p-3 flex flex-col gap-1.5">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-400 border border-amber-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-slate-800/80">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Super Admin</p>
                <p className="text-[11px] text-slate-400">Full Access Granted</p>
              </div>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium">v2.5</span>
          </div>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* MAIN CONTENT BODY (RESPONSIVE MOBILE & DESKTOP)                */}
      {/* ============================================================== */}
      <main className="flex-1 p-3.5 sm:p-5 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full pb-20 lg:pb-8">
        {/* ==================== TAB 1: DASHBOARD ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-white">ড্যাশবোর্ড ওভারভিউ</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">সকল ইউজার, টিকিট বিক্রয়, ডিপোজিট, উইথড্র ও কমিশনের লাইভ রিপোর্ট</p>
            </div>

            {/* 2-Column Mobile KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3.5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-400">মোট ইউজার</span>
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                    <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-white mt-2">{dashboardStats.totalUsers} জন</p>
                <p className="text-[10px] sm:text-xs text-emerald-400 mt-0.5">অ্যাক্টিভ টিকিট: {dashboardStats.totalActiveTickets}</p>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3.5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-400">মোট ডিপোজিট</span>
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                    <ArrowDownCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-emerald-400 mt-2">৳{dashboardStats.totalApprovedDeposit.toLocaleString()}</p>
                <p className="text-[10px] sm:text-xs text-amber-400 mt-0.5">পেন্ডিং: {dashboardStats.pendingDepositsCount} টি</p>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3.5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-400">মোট উইথড্র</span>
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center">
                    <ArrowUpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-rose-400 mt-2">৳{dashboardStats.totalApprovedWithdraw.toLocaleString()}</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{platformSettings.withdrawFeePercent}% ফি: ৳{Math.round(dashboardStats.totalApprovedWithdraw * (platformSettings.withdrawFeePercent / 100)).toLocaleString()}</p>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3.5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs font-medium text-slate-400">ইউজার ব্যালেন্স</span>
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-amber-400 mt-2">৳{dashboardStats.totalUserBalance.toLocaleString()}</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">সকল ওয়ালেটে জমা</p>
              </div>
            </div>

            {/* Recent Pending Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Deposits */}
              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
                    <ArrowDownCircle className="w-4 h-4 text-emerald-400" />
                    সাম্প্রতিক ডিপোজিট
                  </h3>
                  <button onClick={() => handleSelectTab('deposits')} className="text-xs text-amber-400 font-semibold">
                    সব দেখুন →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {deposits.slice(0, 3).map(dep => (
                    <div key={dep.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs sm:text-sm text-white truncate">{dep.userName}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">{dep.method}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                          TrxID: <span className="text-amber-300 font-mono">{dep.trxId}</span> • {dep.senderNumber}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-extrabold text-sm text-emerald-400">৳{dep.amount}</p>
                        {dep.status === 'pending' ? (
                          <div className="flex items-center gap-1 mt-1">
                            <button
                              onClick={() => handleDepositAction(dep.id, 'approved')}
                              className="px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[11px]"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleDepositAction(dep.id, 'rejected')}
                              className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-400 font-semibold text-[11px]"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[11px] font-semibold ${dep.status === 'approved' ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {dep.status === 'approved' ? '✓ Approved' : '✕ Rejected'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Withdrawals */}
              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
                    <ArrowUpCircle className="w-4 h-4 text-rose-400" />
                    সাম্প্রতিক উইথড্র ({platformSettings.withdrawFeePercent}% ফি)
                  </h3>
                  <button onClick={() => handleSelectTab('withdrawals')} className="text-xs text-amber-400 font-semibold">
                    সব দেখুন →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {withdrawals.slice(0, 3).map(wth => (
                    <div key={wth.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs sm:text-sm text-white truncate">{wth.userName}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">{wth.method}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          ৳{wth.amount} - ফি ৳{wth.feeAmount} = <span className="text-emerald-400 font-bold">৳{wth.netPayable}</span>
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        {wth.status === 'pending' ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleWithdrawAction(wth.id, 'approved')}
                              className="px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[11px]"
                            >
                              Pay
                            </button>
                            <button
                              onClick={() => handleWithdrawAction(wth.id, 'rejected')}
                              className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-400 font-semibold text-[11px]"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[11px] font-semibold ${wth.status === 'approved' ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {wth.status === 'approved' ? '✓ Paid' : '✕ Rejected'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: USER MANAGEMENT ==================== */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">ইউজার ম্যানেজমেন্ট</h2>
                <p className="text-xs text-slate-400">প্রতিটি ইউজারের টিকিট, ব্যালেন্স ও Level 1-3 টিম রিপোর্ট দেখুন</p>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={e => setUserSearch(e.target.value)}
                  placeholder="নাম, মোবাইল, ID বা রেফার কোড..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Mobile-Friendly Card List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredUsers.map(user => {
                const totalTeamActive =
                  user.referStats.level1.activeMembers +
                  user.referStats.level2.activeMembers +
                  user.referStats.level3.activeMembers;
                const totalTeamDeposit =
                  user.referStats.level1.totalDeposit +
                  user.referStats.level2.totalDeposit +
                  user.referStats.level3.totalDeposit;

                return (
                  <div key={user.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-sm sm:text-base text-white">{user.name}</h3>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              user.status === 'active'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {user.status === 'active' ? 'Active' : 'Suspended'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {user.phone} • <span className="text-amber-400 font-mono">{user.referCode}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-black text-amber-400">৳{user.balance.toLocaleString()}</p>
                        <p className="text-[11px] text-indigo-300">স্পিন: {user.spinsAvailable} টি</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-900/80 border border-slate-800/80 rounded-xl p-2.5 text-center text-[11px]">
                      <div>
                        <span className="text-slate-400 block">কেনা টিকিট</span>
                        <strong className="text-white">{user.ticketsOwned.length} টি</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">ডিপোজিট / উইথড্র</span>
                        <strong className="text-emerald-400">৳{user.totalDeposit}</strong> / <strong className="text-rose-400">৳{user.totalWithdraw}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">টিম অ্যাক্টিভ</span>
                        <strong className="text-amber-300">{totalTeamActive} জন (৳{totalTeamDeposit.toLocaleString()})</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedUserModal(user);
                        setUserModalLevelTab('level1');
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      সম্পূর্ণ ডিটেইলস ও টিম রিপোর্ট দেখুন
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: TICKET PACKAGES ==================== */}
        {activeTab === 'tickets' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">টিকিট প্যাকেজ ম্যানেজমেন্ট</h2>
                <p className="text-xs text-slate-400">মূল্য, প্রফিট % ও প্যাকেজ ইউজার নিয়ন্ত্রণ করুন</p>
              </div>
              <button
                onClick={() => setShowAddPackageForm(!showAddPackageForm)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shrink-0"
              >
                <Plus className="w-4 h-4" />
                নতুন টিকিট
              </button>
            </div>

            {showAddPackageForm && (
              <form onSubmit={handleCreateNewPackage} className="bg-[#0F172A] border border-amber-500/40 rounded-2xl p-4 space-y-3">
                <h3 className="font-bold text-amber-400 text-xs">নতুন টিকিট প্যাকেজ তৈরি করুন</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">টিকিটের নাম</label>
                    <input
                      type="text"
                      placeholder="Platinum Tix"
                      value={newPackageForm.name}
                      onChange={e => setNewPackageForm({ ...newPackageForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">টিকিট মূল্য (৳)</label>
                    <input
                      type="number"
                      placeholder="3000"
                      value={newPackageForm.price}
                      onChange={e => setNewPackageForm({ ...newPackageForm, price: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">দৈনিক প্রফিট (%)</label>
                    <input
                      type="number"
                      placeholder="6"
                      value={newPackageForm.profitPercent}
                      onChange={e => setNewPackageForm({ ...newPackageForm, profitPercent: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">মেয়াদ (দিন)</label>
                    <input
                      type="number"
                      value={newPackageForm.validityDays}
                      onChange={e => setNewPackageForm({ ...newPackageForm, validityDays: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setShowAddPackageForm(false)} className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs">
                    বাতিল
                  </button>
                  <button type="submit" className="px-4 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold">
                    সেভ করুন
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ticketPackages.map(pkg => {
                const isEditing = editingPackage?.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    className={`bg-[#0F172A] border rounded-2xl p-4 flex flex-col justify-between ${
                      pkg.status === 'active' ? 'border-slate-800' : 'border-rose-500/30 opacity-75'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          {pkg.profitPercent}% Daily
                        </span>
                        <button
                          onClick={() => handleTogglePackageStatus(pkg.id)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            pkg.status === 'active' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}
                        >
                          {pkg.status === 'active' ? 'Active' : 'Disabled'}
                        </button>
                      </div>

                      {isEditing ? (
                        <div className="space-y-2 my-2">
                          <input
                            type="text"
                            value={editingPackage.name}
                            onChange={e => setEditingPackage({ ...editingPackage, name: e.target.value })}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] text-slate-400">মূল্য (৳)</label>
                              <input
                                type="number"
                                value={editingPackage.price}
                                onChange={e => setEditingPackage({ ...editingPackage, price: e.target.value })}
                                className="w-full px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-slate-400">প্রফিট %</label>
                              <input
                                type="number"
                                value={editingPackage.profitPercent}
                                onChange={e => setEditingPackage({ ...editingPackage, profitPercent: e.target.value })}
                                className="w-full px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-base font-extrabold text-white">{pkg.name}</h3>
                          <p className="text-xl font-black text-amber-400 mt-0.5">৳{pkg.price.toLocaleString()}</p>
                          <div className="mt-2.5 space-y-1 text-xs text-slate-400 border-t border-slate-800/80 pt-2.5">
                            <div className="flex justify-between">
                              <span>দৈনিক আয়:</span>
                              <span className="text-emerald-400 font-bold">৳{pkg.dailyIncome}/দিন</span>
                            </div>
                            <div className="flex justify-between">
                              <span>মেয়াদ:</span>
                              <span className="text-white font-semibold">{pkg.validityDays} দিন</span>
                            </div>
                            <div className="flex justify-between">
                              <span>বিক্রি / অ্যাক্টিভ:</span>
                              <span className="text-indigo-300 font-semibold">{pkg.totalSold} / {pkg.activeHolders} জন</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-800/80 flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <button onClick={handleSaveEditedPackage} className="flex-1 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
                            Save
                          </button>
                          <button onClick={() => setEditingPackage(null)} className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs">
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setEditingPackage(pkg)}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            onClick={() => setSelectedPackageBuyersModal(pkg)}
                            className="flex-1 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center justify-center gap-1"
                          >
                            <Users className="w-3 h-3" />
                            ইউজার ({pkg.activeHolders})
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: DEPOSITS ==================== */}
        {activeTab === 'deposits' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">ডিপোজিট ম্যানেজমেন্ট</h2>
                <p className="text-xs text-slate-400">সেন্ডার নম্বর ও TrxID যাচাই করে অ্যাপ্রুভ করুন</p>
              </div>
              <div className="flex items-center gap-1 bg-[#0F172A] p-1 rounded-xl border border-slate-800 self-start">
                {['all', 'pending', 'approved', 'rejected'].map(f => (
                  <button
                    key={f}
                    onClick={() => setDepositFilter(f)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                      depositFilter === f ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {deposits
                .filter(d => depositFilter === 'all' || d.status === depositFilter)
                .map(dep => (
                  <div key={dep.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-400">{dep.id} • {dep.time}</span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          dep.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : dep.status === 'rejected'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {dep.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-white">{dep.userName} <span className="text-xs text-slate-400">({dep.userId})</span></p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-pink-500/15 text-pink-400 font-bold mr-1.5">{dep.method}</span>
                          <span className="font-mono">{dep.senderNumber}</span>
                        </p>
                      </div>
                      <p className="text-lg font-black text-emerald-400">৳{dep.amount.toLocaleString()}</p>
                    </div>

                    <div className="bg-slate-900 rounded-xl px-3 py-2 flex items-center justify-between text-xs">
                      <span className="text-slate-400">Transaction ID:</span>
                      <span className="font-mono font-bold text-amber-300">{dep.trxId}</span>
                    </div>

                    {dep.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleDepositAction(dep.id, 'approved')}
                          className="py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                        >
                          ✓ Approve Deposit
                        </button>
                        <button
                          onClick={() => handleDepositAction(dep.id, 'rejected')}
                          className="py-2 rounded-xl bg-rose-500/20 text-rose-400 font-bold text-xs"
                        >
                          ✕ Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 5: WITHDRAWALS ==================== */}
        {activeTab === 'withdrawals' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">উইথড্র ম্যানেজমেন্ট ({platformSettings.withdrawFeePercent}% ফি)</h2>
                <p className="text-xs text-slate-400">সময়: {platformSettings.withdrawStartTime} – {platformSettings.withdrawEndTime} • সর্বনিম্ন ৳{platformSettings.minWithdraw}</p>
              </div>
              <div className="flex items-center gap-1 bg-[#0F172A] p-1 rounded-xl border border-slate-800 self-start">
                {['all', 'pending', 'approved', 'rejected'].map(f => (
                  <button
                    key={f}
                    onClick={() => setWithdrawFilter(f)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                      withdrawFilter === f ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {withdrawals
                .filter(w => withdrawFilter === 'all' || w.status === withdrawFilter)
                .map(wth => (
                  <div key={wth.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-400">{wth.id} • {wth.time}</span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          wth.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : wth.status === 'rejected'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {wth.status}
                      </span>
                    </div>

                    <div>
                      <p className="font-bold text-sm text-white">{wth.userName} <span className="text-xs text-slate-400">({wth.userId})</span></p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        <span className="px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-400 font-bold mr-1.5">{wth.method}</span>
                        <span className="font-mono">{wth.accountNumber}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-900 rounded-xl p-2.5 text-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">রিকোয়েস্ট</span>
                        <strong className="text-white">৳{wth.amount}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">ফি ({wth.feePercent}%)</span>
                        <strong className="text-rose-400">-৳{wth.feeAmount}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">নেট পেমেন্ট</span>
                        <strong className="text-emerald-400 text-sm">৳{wth.netPayable}</strong>
                      </div>
                    </div>

                    {wth.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleWithdrawAction(wth.id, 'approved')}
                          className="py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                        >
                          ✓ Approve & Pay ৳{wth.netPayable}
                        </button>
                        <button
                          onClick={() => handleWithdrawAction(wth.id, 'rejected')}
                          className="py-2 rounded-xl bg-rose-500/20 text-rose-400 font-bold text-xs"
                        >
                          ✕ Reject & Refund
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 6: SPIN WHEEL % ==================== */}
        {activeTab === 'spin' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">স্পিন হুইল ও উইন চান্স (%)</h2>
                <p className="text-xs text-slate-400">সব স্লটের মোট চান্স অবশ্যই ১০০% হতে হবে</p>
              </div>
              <div
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold self-start ${
                  totalSpinProbability === 100
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                    : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                }`}
              >
                মোট চান্স: {totalSpinProbability}% {totalSpinProbability === 100 ? '✓ সঠিক' : '(১০০% করুন)'}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {spinSegments.map((seg, idx) => (
                <div key={seg.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: seg.color }} />
                      <span className="text-xs font-bold text-slate-300">স্লট #{idx + 1}</span>
                    </div>
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400">
                      চান্স: {seg.probability}%
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">লেবেল</label>
                      <input
                        type="text"
                        value={seg.label}
                        onChange={e => handleUpdateSpinSegment(seg.id, 'label', e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">প্রাইজ (৳)</label>
                      <input
                        type="number"
                        value={seg.amount}
                        onChange={e => handleUpdateSpinSegment(seg.id, 'amount', e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-emerald-400 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-1">চান্স (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={seg.probability}
                        onChange={e => handleUpdateSpinSegment(seg.id, 'probability', e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-amber-400 font-bold"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={seg.probability}
                    onChange={e => handleUpdateSpinSegment(seg.id, 'probability', e.target.value)}
                    className="w-full accent-amber-500"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                if (totalSpinProbability !== 100) {
                  showToast('সব স্লটের মোট চান্স অবশ্যই ১০০% হতে হবে!', 'error');
                  return;
                }
                showToast('স্পিন হুইলের উইন চান্স % সেভ হয়েছে!');
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
            >
              স্পিন সেটিংস সেভ করুন
            </button>
          </div>
        )}

        {/* ==================== TAB 7: REFER COMMISSION & SPINS ==================== */}
        {activeTab === 'refer' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-white">রেফার কমিশন (%) ও স্পিন কন্ট্রোল</h2>
              <p className="text-xs text-slate-400">ডিপোজিটে কোনো কমিশন নেই — শুধু টিকিট কিনলেই কমিশন ও স্পিন যুক্ত হবে</p>
            </div>

            <div className="bg-gradient-to-r from-amber-500/15 via-[#0F172A] to-emerald-500/15 border border-amber-500/40 rounded-2xl p-4 space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold">
                  ডিপোজিটে কোনো টাকা নেই (৳0)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                  টিকিট ক্রয়ে অ্যাক্টিভ
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                মেম্বার ডিপোজিট করার পর যখন যেকোনো মূল্যের <strong>টিকিট কিনে Active</strong> হবে, তখনই ওই টিকিটের দামের ওপর নির্ধারিত পার্সেন্টেজ (%) কমিশন ও ফ্রি স্পিন আপলাইন পাবে।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {referConfig.levels.map(lvl => (
                <div key={lvl.level} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-extrabold">
                      LEVEL {lvl.level}
                    </span>
                    <span className="text-[11px] text-slate-400">{lvl.title}</span>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">টিকিট মূল্যের ওপর কমিশন (%)</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={lvl.commissionPercent}
                        onChange={e => handleUpdateReferLevel(lvl.level, 'commissionPercent', Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-base font-extrabold text-amber-400"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      ৳২,০০০ টিকিট কিনলে পাবে: <span className="text-emerald-400 font-bold">৳{Math.round((2000 * lvl.commissionPercent) / 100)}</span>
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">টিকিট কিনলে ফ্রি স্পিন?</span>
                      <button
                        onClick={() => handleUpdateReferLevel(lvl.level, 'giveSpin', !lvl.giveSpin)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          lvl.giveSpin ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {lvl.giveSpin ? 'হ্যাঁ (ON)' : 'না (OFF)'}
                      </button>
                    </div>

                    {lvl.giveSpin && (
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">কয়টি স্পিন পাবে?</label>
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={lvl.spinCount}
                          onChange={e => handleUpdateReferLevel(lvl.level, 'spinCount', Number(e.target.value))}
                          className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-emerald-400"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => showToast('টিকিট ক্রয় ভিত্তিক রেফার কমিশন ও স্পিন রুলস সেভ হয়েছে!')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
            >
              রেফার সেটিংস সেভ করুন
            </button>
          </div>
        )}

        {/* ==================== TAB 8: SALARY & DAILY TARGETS ==================== */}
        {activeTab === 'salary' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-white">টিম স্যালারি মাইলস্টোন</h2>
                <p className="text-xs text-slate-400">অ্যাক্টিভ মেম্বার ও টিম ডিপোজিট শর্ত অনুযায়ী স্যালারি সেট করুন</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {salaryMilestones.map(ms => (
                  <div key={ms.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={ms.title}
                        onChange={e => handleUpdateSalaryMilestone(ms.id, 'title', e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                      />
                      <span className="text-[11px] text-emerald-400 font-semibold shrink-0">{ms.claimedCount} ক্লেইম</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">অ্যাক্টিভ জন</label>
                        <input
                          type="number"
                          value={ms.requiredActiveMembers}
                          onChange={e => handleUpdateSalaryMilestone(ms.id, 'requiredActiveMembers', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-indigo-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">টিম ডিপোজিট</label>
                        <input
                          type="number"
                          value={ms.requiredTeamDeposit}
                          onChange={e => handleUpdateSalaryMilestone(ms.id, 'requiredTeamDeposit', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">স্যালারি (৳)</label>
                        <input
                          type="number"
                          value={ms.rewardAmount}
                          onChange={e => handleUpdateSalaryMilestone(ms.id, 'rewardAmount', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-extrabold text-amber-400"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">ডেইলি রেফার টার্গেট চ্যালেঞ্জ</h3>
                <p className="text-xs text-slate-400">ডেইলি টার্গেটের ক্যাশ ও ফ্রি স্পিন রিওয়ার্ড পরিবর্তন করুন</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dailyTargets.map(dt => (
                  <div key={dt.id} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={dt.title}
                        onChange={e => handleUpdateDailyTarget(dt.id, 'title', e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                      />
                      <button
                        onClick={() => handleUpdateDailyTarget(dt.id, 'active', !dt.active)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                          dt.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {dt.active ? 'Active' : 'Off'}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">টার্গেট (জন)</label>
                        <input
                          type="number"
                          value={dt.targetCount}
                          onChange={e => handleUpdateDailyTarget(dt.id, 'targetCount', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">ক্যাশ (৳)</label>
                        <input
                          type="number"
                          value={dt.rewardCash}
                          onChange={e => handleUpdateDailyTarget(dt.id, 'rewardCash', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-emerald-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">ফ্রি স্পিন</label>
                        <input
                          type="number"
                          value={dt.rewardSpins}
                          onChange={e => handleUpdateDailyTarget(dt.id, 'rewardSpins', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-amber-400"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => showToast('টিম স্যালারি ও ডেইলি টার্গেট সেটিংস সেভ করা হয়েছে!')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
              >
                সব পরিবর্তন সেভ করুন
              </button>
            </div>
          </div>
        )}

        {/* ==================== TAB 9: SETTINGS ==================== */}
        {activeTab === 'settings' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-white">সিস্টেম ও পেমেন্ট সেটিংস</h2>
              <p className="text-xs text-slate-400">ডিপোজিট নম্বর, উইথড্র ফি % ও সময়সূচি নিয়ন্ত্রণ করুন</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-3">
                <h3 className="font-bold text-amber-400 text-xs">ডিপোজিট এজেন্ট / পার্সোনাল নম্বর</h3>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">bKash নম্বর</label>
                  <input
                    type="text"
                    value={platformSettings.bkashAgent}
                    onChange={e => setPlatformSettings({ ...platformSettings, bkashAgent: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Nagad নম্বর</label>
                  <input
                    type="text"
                    value={platformSettings.nagadAgent}
                    onChange={e => setPlatformSettings({ ...platformSettings, nagadAgent: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Rocket নম্বর</label>
                  <input
                    type="text"
                    value={platformSettings.rocketAgent}
                    onChange={e => setPlatformSettings({ ...platformSettings, rocketAgent: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">টেলিগ্রাম সাপোর্ট লিংক</label>
                  <input
                    type="text"
                    value={platformSettings.telegramSupport}
                    onChange={e => setPlatformSettings({ ...platformSettings, telegramSupport: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-indigo-300"
                  />
                </div>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-4 space-y-3">
                <h3 className="font-bold text-amber-400 text-xs">উইথড্র রুলস ও ফি কন্ট্রোল</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">সর্বনিম্ন উইথড্র (৳)</label>
                    <input
                      type="number"
                      value={platformSettings.minWithdraw}
                      onChange={e => setPlatformSettings({ ...platformSettings, minWithdraw: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">গুণিতক নিয়ম (৳)</label>
                    <input
                      type="number"
                      value={platformSettings.withdrawMultiple}
                      onChange={e => setPlatformSettings({ ...platformSettings, withdrawMultiple: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">উইথড্র ফি (%)</label>
                    <input
                      type="number"
                      value={platformSettings.withdrawFeePercent}
                      onChange={e => setPlatformSettings({ ...platformSettings, withdrawFeePercent: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-rose-400 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">মেইনটেন্যান্স মোড</label>
                    <button
                      onClick={() => setPlatformSettings({ ...platformSettings, maintenanceMode: !platformSettings.maintenanceMode })}
                      className={`w-full py-2 rounded-xl text-xs font-bold border ${
                        platformSettings.maintenanceMode
                          ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      }`}
                    >
                      {platformSettings.maintenanceMode ? 'Maintenance ON' : 'Site Live'}
                    </button>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">উইথড্র শুরু</label>
                    <input
                      type="text"
                      value={platformSettings.withdrawStartTime}
                      onChange={e => setPlatformSettings({ ...platformSettings, withdrawStartTime: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">উইথড্র শেষ</label>
                    <input
                      type="text"
                      value={platformSettings.withdrawEndTime}
                      onChange={e => setPlatformSettings({ ...platformSettings, withdrawEndTime: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => showToast('প্ল্যাটফর্মের সকল সেটিংস সেভ করা হয়েছে!')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
            >
              সিস্টেম সেটিংস সেভ করুন
            </button>
          </div>
        )}
      </main>

      {/* ============================================================== */}
      {/* MODAL 1: COMPLETE USER DETAILS (MOBILE BOTTOM-SHEET / MODAL)   */}
      {/* ============================================================== */}
      {selectedUserModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#0B1120] border-t sm:border border-slate-700 rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-[#0B1120] z-10">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-xl font-extrabold text-white">{selectedUserModal.name}</h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    {selectedUserModal.id}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {selectedUserModal.phone} • আপলাইন: {selectedUserModal.referredBy}
                </p>
              </div>
              <button
                onClick={() => setSelectedUserModal(null)}
                className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-5">
              {/* Financial Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <p className="text-[11px] text-slate-400">বর্তমান ব্যালেন্স</p>
                  <p className="text-base sm:text-xl font-black text-amber-400 mt-0.5">৳{selectedUserModal.balance.toLocaleString()}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <p className="text-[11px] text-slate-400">মোট ডিপোজিট</p>
                  <p className="text-base sm:text-xl font-black text-emerald-400 mt-0.5">৳{selectedUserModal.totalDeposit.toLocaleString()}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <p className="text-[11px] text-slate-400">মোট উইথড্র</p>
                  <p className="text-base sm:text-xl font-black text-rose-400 mt-0.5">৳{selectedUserModal.totalWithdraw.toLocaleString()}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <p className="text-[11px] text-slate-400">ওয়ালেট ও স্পিন</p>
                  <p className="text-xs font-bold text-white mt-0.5">{selectedUserModal.walletInfo.method}: {selectedUserModal.walletInfo.number}</p>
                  <p className="text-xs font-bold text-indigo-400">স্পিন: {selectedUserModal.spinsAvailable} টি</p>
                </div>
              </div>

              {/* Admin Controls */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ব্যালেন্স অ্যাড / কর্তন (৳)</label>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      placeholder="টাকা লিখুন"
                      value={balanceAdjustInput}
                      onChange={e => setBalanceAdjustInput(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <button
                      onClick={() => handleAdjustUserBalance(selectedUserModal.id, 'add')}
                      className="px-2.5 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shrink-0"
                    >
                      +Add
                    </button>
                    <button
                      onClick={() => handleAdjustUserBalance(selectedUserModal.id, 'deduct')}
                      className="px-2.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-400 font-bold text-xs shrink-0"
                    >
                      -Cut
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ফ্রি স্পিন যোগ / কর্তন</label>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      placeholder="স্পিন সংখ্যা"
                      value={spinAdjustInput}
                      onChange={e => setSpinAdjustInput(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <button
                      onClick={() => handleAdjustUserSpins(selectedUserModal.id, 'add')}
                      className="px-2.5 py-1.5 rounded-xl bg-indigo-500 text-white font-bold text-xs shrink-0"
                    >
                      +Spin
                    </button>
                    <button
                      onClick={() => handleAdjustUserSpins(selectedUserModal.id, 'deduct')}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs shrink-0"
                    >
                      -Cut
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  <button
                    onClick={() => handleToggleUserStatus(selectedUserModal.id)}
                    className={`w-full py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 ${
                      selectedUserModal.status === 'active'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-emerald-500 text-slate-950'
                    }`}
                  >
                    {selectedUserModal.status === 'active' ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                    {selectedUserModal.status === 'active' ? 'অ্যাকাউন্ট সাসপেন্ড করুন' : 'অ্যাকাউন্ট আনব্লক করুন'}
                  </button>
                </div>
              </div>

              {/* Owned Tickets List */}
              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  <Ticket className="w-4 h-4 text-amber-400" />
                  কেনা টিকিট সমূহ ({selectedUserModal.ticketsOwned.length} টি)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedUserModal.ticketsOwned.map(tkt => (
                    <div key={tkt.serial} className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-amber-400">{tkt.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">{tkt.serial}</span>
                      </div>
                      <p className="text-xs text-white mt-1">মূল্য: ৳{tkt.price} • দৈনিক: ৳{tkt.dailyIncome}</p>
                      <p className="text-[10px] text-emerald-400 mt-0.5">বাকি: {tkt.daysLeft} দিন</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Level 1, 2, 3 Team Breakdown */}
              <div className="space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  রেফার টিম রিপোর্ট (Level 1, 2, 3 ডিপোজিট ও অ্যাক্টিভ)
                </h4>
                <div className="grid grid-cols-3 gap-1.5">
                  {['level1', 'level2', 'level3'].map((lvlKey, idx) => {
                    const stat = selectedUserModal.referStats[lvlKey];
                    return (
                      <button
                        key={lvlKey}
                        onClick={() => setUserModalLevelTab(lvlKey)}
                        className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition ${
                          userModalLevelTab === lvlKey
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-900 text-slate-300 border-slate-700'
                        }`}
                      >
                        Lvl {idx + 1} ({stat.activeMembers}/{stat.totalMembers})
                      </button>
                    );
                  })}
                </div>

                {(() => {
                  const activeLevelData = selectedUserModal.referStats[userModalLevelTab];
                  return (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-950/70 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400">মোট মেম্বার</p>
                          <p className="text-sm font-extrabold text-white">{activeLevelData.totalMembers} জন</p>
                        </div>
                        <div className="bg-slate-950/70 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400">অ্যাক্টিভ</p>
                          <p className="text-sm font-extrabold text-emerald-400">{activeLevelData.activeMembers} জন</p>
                        </div>
                        <div className="bg-slate-950/70 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400">মোট ডিপোজিট</p>
                          <p className="text-sm font-extrabold text-amber-400">৳{activeLevelData.totalDeposit.toLocaleString()}</p>
                        </div>
                      </div>

                      {activeLevelData.members.length > 0 ? (
                        <div className="space-y-2">
                          {activeLevelData.members.map((m, i) => (
                            <div key={i} className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5 flex items-center justify-between text-xs">
                              <div>
                                <p className="font-bold text-white">{m.name}</p>
                                <p className="text-[10px] text-slate-400">{m.phone} • <span className="text-indigo-300">{m.ticket}</span></p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-emerald-400">৳{m.deposit.toLocaleString()}</p>
                                <span className={`text-[10px] font-bold ${m.active ? 'text-emerald-400' : 'text-slate-500'}`}>
                                  {m.active ? '● Active' : '○ Inactive'}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500 text-center py-2">এই লেভেলে কোনো মেম্বার নেই</p>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 2: PACKAGE BUYER DETAILS                                 */}
      {/* ============================================================== */}
      {selectedPackageBuyersModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#0B1120] border-t sm:border border-slate-700 rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-4 sm:p-5 space-y-3.5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-white">
                  {selectedPackageBuyersModal.name} (৳{selectedPackageBuyersModal.price})
                </h3>
                <p className="text-xs text-slate-400">দৈনিক আয়: ৳{selectedPackageBuyersModal.dailyIncome} ({selectedPackageBuyersModal.profitPercent}%)</p>
              </div>
              <button
                onClick={() => setSelectedPackageBuyersModal(null)}
                className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              {users
                .filter(u => u.ticketsOwned.some(t => t.name === selectedPackageBuyersModal.name))
                .map(holder => {
                  const tkt = holder.ticketsOwned.find(t => t.name === selectedPackageBuyersModal.name);
                  return (
                    <div key={holder.id} className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-xs sm:text-sm text-white">{holder.name} <span className="text-xs text-slate-400">({holder.phone})</span></p>
                        <p className="text-[11px] text-slate-400">সিরিয়াল: <span className="text-amber-400 font-mono">{tkt?.serial}</span></p>
                      </div>
                      <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-400">
                        বাকি {tkt?.daysLeft} দিন
                      </span>
                    </div>
                  );
                })}
              {users.filter(u => u.ticketsOwned.some(t => t.name === selectedPackageBuyersModal.name)).length === 0 && (
                <p className="text-xs text-slate-400 text-center py-5">
                  মোট অ্যাক্টিভ হোল্ডার: {selectedPackageBuyersModal.activeHolders} জন
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}