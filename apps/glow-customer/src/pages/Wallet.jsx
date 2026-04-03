import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Wallet as WalletIcon, TrendingUp, History, ArrowUpRight, Gift, ShoppingBag, Leaf } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import { useAppContext } from '../context/AppContext';
import { MockDB } from '../services/MockDB';

export default function Wallet() {
    const navigate = useNavigate();
    const { walletBalance } = useAppContext();

    const [transactions, setTransactions] = React.useState([]);

    React.useEffect(() => {
        const loadTx = async () => {
            const user = await MockDB.getCurrentUser();
            if (user?.transactions) {
                setTransactions(user.transactions.map(t => ({
                    id: t.id,
                    title: t.description,
                    sub: new Date(t.date).toLocaleDateString(),
                    amount: (t.type === 'credit' ? '+' : '-') + t.amount,
                    icon: t.type === 'credit' ? 'stars' : 'payments',
                    type: t.type
                })));
            }
        };
        loadTx();
    }, [walletBalance]); // Reload when balance changes

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans transition-colors">
            <PageHeader title="Glow Wallet" />

            <main className="max-w-md mx-auto px-4 py-6 flex flex-col gap-6">
                {/* Top Balance Card */}
                <div className="relative overflow-hidden rounded-xl bg-white dark:bg-[#2a1e2a] p-8 shadow-[0_10px_30px_-5px_rgba(210,70,126,0.15)] flex flex-col items-center text-center gap-2 border border-rose-soft/50">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#E0B46D]/10 rounded-full -ml-12 -mb-12 blur-2xl"></div>

                    <p className="text-[#8e576d] dark:text-rose-soft/70 text-sm font-medium uppercase tracking-widest">Total Balance</p>

                    <div className="flex flex-col gap-0 items-center">
                        <h1 className="font-display text-5xl font-bold leading-tight tracking-tighter bg-gradient-to-r from-[#E0B46D] via-[#FBE6B2] to-[#E0B46D] bg-[length:200%_auto] bg-clip-text text-transparent">
                            {walletBalance.toLocaleString()}
                        </h1>
                        <p className="font-display text-xl font-semibold opacity-90 -mt-1 bg-gradient-to-r from-[#E0B46D] via-[#FBE6B2] to-[#E0B46D] bg-[length:200%_auto] bg-clip-text text-transparent">Credits</p>
                    </div>

                    <div className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-soft dark:bg-primary/20">
                        <span className="material-symbols-outlined text-sm text-primary">payments</span>
                        <p className="text-primary dark:text-rose-soft text-sm font-bold">≈ ${(walletBalance / 100).toFixed(2)} USD</p>
                    </div>
                </div>

                {/* Action Button Row */}
                <div className="flex gap-4">
                    <Link to="/earn" className="flex-1 flex flex-col items-center justify-center gap-2 rounded-xl h-24 bg-primary text-white shadow-lg active:scale-95 transition-transform hover:bg-rose-600">
                        <span className="material-symbols-outlined text-2xl">add_circle</span>
                        <span className="text-sm font-bold tracking-wide">Earn More</span>
                    </Link>
                    <Link to="/marketplace" className="flex-1 flex flex-col items-center justify-center gap-2 rounded-xl h-24 bg-white dark:bg-[#2a1e2a] border-2 border-primary/20 text-primary shadow-sm active:scale-95 transition-transform hover:bg-rose-50 dark:hover:bg-white/5">
                        <span className="material-symbols-outlined text-2xl">redeem</span>
                        <span className="text-sm font-bold tracking-wide">Redeem</span>
                    </Link>
                </div>

                {/* Transaction History */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-[#191013] dark:text-white text-lg font-display font-bold">Recent Activity</h3>
                        <button className="text-primary text-sm font-bold hover:underline">View All</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {transactions.map(tx => (
                            <TransactionItem
                                key={tx.id}
                                icon={tx.icon}
                                title={tx.title}
                                sub={tx.sub}
                                amount={tx.amount}
                            />
                        ))}
                    </div>
                </div>
            </main>

            {/* Bottom Tab Bar (Local instance for wallet context) */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 glass-nav px-8 flex items-center justify-between z-50">
                <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">analytics</span>
                    <span className="text-[10px] font-bold">Profile</span>
                </button>
                <div className="relative -top-6">
                    <button onClick={() => navigate('/scan')} className="size-14 rounded-full bg-primary shadow-xl shadow-primary/40 flex items-center justify-center text-white active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-3xl">add</span>
                    </button>
                </div>
                <button onClick={() => navigate('/marketplace')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">shopping_bag</span>
                    <span className="text-[10px] font-bold">Shop</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined fill-1">account_balance_wallet</span>
                    <span className="text-[10px] font-bold">Wallet</span>
                </button>
            </nav>
        </div>
    );
}

const TransactionItem = ({ icon, title, sub, amount, opacity = '' }) => (
    <div className={`flex items-center gap-4 bg-white dark:bg-[#2a1e2a] p-4 rounded-xl shadow-sm border border-rose-soft/30 ${opacity}`}>
        <div className="flex items-center justify-center rounded-lg bg-rose-soft dark:bg-primary/20 shrink-0 size-12">
            {icon === 'recycling' ? (
                <span className="material-symbols-outlined text-green-500">eco</span>
            ) : (
                <span className="material-symbols-outlined text-primary">{icon}</span>
            )}
        </div>
        <div className="flex flex-col flex-1">
            <p className="text-[#191013] dark:text-white text-base font-bold leading-tight">{title}</p>
            <p className="text-[#8e576d] dark:text-rose-soft/60 text-xs font-medium">{sub}</p>
        </div>
        <div className="text-right">
            <p className="text-green-600 dark:text-green-400 text-base font-bold">{amount}</p>
            <p className="text-[10px] text-[#8e576d] dark:text-rose-soft/50 font-medium">Credits</p>
        </div>
    </div>
);
