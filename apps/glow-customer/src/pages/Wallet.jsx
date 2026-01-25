import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Wallet() {
    const { walletBalance, transactions } = useAppContext();

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#191013] dark:text-[#fcf9f8] pb-20">
            <div className="relative flex flex-col max-w-md mx-auto overflow-x-hidden border-x border-rose-soft/20 shadow-2xl min-h-screen">

                {/* TopAppBar */}
                <div className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-rose-soft/30">
                    <Link to="/" className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-rose-soft transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
                    </Link>
                    <h2 className="text-primary font-display text-xl font-bold leading-tight tracking-tight flex-1 text-center pr-10">Glow Wallet</h2>
                </div>

                <div className="flex-1 px-4 py-6 flex flex-col gap-6">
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
                </div>

                {/* Bottom Navigation Bar */}
                <div className="sticky bottom-0 w-full bg-white/90 dark:bg-[#2a1e2a]/90 backdrop-blur-md border-t border-rose-soft/30 px-6 py-3 flex justify-between items-center z-50">
                    <Link to="/" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">home</span>
                        <span className="text-[10px] font-bold">Home</span>
                    </Link>
                    <Link to="/scan" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">qr_code_scanner</span>
                        <span className="text-[10px] font-bold">Scan</span>
                    </Link>
                    <div className="flex flex-col items-center gap-1 text-primary scale-110">
                        <div className="relative">
                            <span className="material-symbols-outlined fill-1">account_balance_wallet</span>
                            <span className="absolute -top-1 -right-1 size-2 bg-[#E0B46D] rounded-full shadow-[0_0_8px_#E0B46D]"></span>
                        </div>
                        <span className="text-[10px] font-bold">Wallet</span>
                    </div>
                    <Link to="/marketplace" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">local_mall</span>
                        <span className="text-[10px] font-bold">Shop</span>
                    </Link>
                    <Link to="/onboarding" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">person</span>
                        <span className="text-[10px] font-bold">Profile</span>
                    </Link>
                </div>
            </div>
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
