import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, ShieldCheck, Trophy, Leaf, Wallet, ChevronRight, LogOut, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAppContext } from '../context/AppContext';
import PageHeader from '../components/layout/PageHeader';

export default function Profile() {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const { walletBalance, communityProgress } = useAppContext();

    const stats = [
        { label: 'Glow Credits', value: walletBalance.toLocaleString(), icon: Wallet, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        { label: 'Streak', value: '7 Days', icon: Trophy, color: 'text-primary', bg: 'bg-primary/10' },
        { label: 'Recycled', value: communityProgress.totalRecycled, icon: Leaf, color: 'text-green-500', bg: 'bg-green-500/10' },
    ];

    const menuItems = [
        { label: 'Skin Health Report', icon: ShieldCheck, path: '/challenges' },
        { label: 'My Favorites', icon: Heart, path: '/marketplace' },
        { label: 'Routine Settings', icon: Settings, path: '/scheduler' },
        { label: 'Wallet & Rewards', icon: Wallet, path: '/wallet' },
    ];

    return (
        <div className={`min-h-screen pb-24 ${isDark ? 'bg-background-dark text-white' : 'bg-background-light text-slate-900'}`}>
            <PageHeader title="My Profile" rightElement={
                <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
                    <Settings size={20} />
                </button>
            } />

            <main className="px-6 py-8">
                {/* User Info */}
                <div className="flex flex-col items-center mb-10">
                    <div className="relative mb-4">
                        <div className="size-24 rounded-full border-4 border-primary p-1 shadow-xl shadow-primary/20">
                            <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCgRhEXjnRlEVNCcMQqYowypYz-0pZ8dUeaXgqmEwDPR7onwYbJk3cWQmiDgzellNITg5K4vs8_HHPgIjp5Rb_Em8UEKPU44OVXkmyiG55Ih1Nluag_yOknszY9dvYPO14XNz7126CA4kj6J7p1m_qY17k4CAQCgHinywCMsjFgDCoqzE_Rq9dt2qbk0ly8DYgDc5qzy99Y_3BldWP2rgHLyJOwmOoXhICbVxU9HV55b8VyZeWvqvdQDcKPrI991FUOrhCc7foaPT4a")' }}></div>
                        </div>
                        <div className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-background-dark">
                            <ShieldCheck size={14} />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold font-display">Elena Rose</h2>
                    <p className="text-slate-500 dark:text-gray-400 text-sm">Combined / Sensitive Skin</p>
                </div>

                {/* Horizontal Stats */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 shadow-sm">
                            <div className={`size-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-2`}>
                                <stat.icon size={20} />
                            </div>
                            <p className="text-sm font-bold">{stat.value}</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Profile Completion */}
                <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-6 text-white mb-10 shadow-lg shadow-primary/20">
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-80">Profile Level</p>
                        <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">Glow Expert</span>
                    </div>
                    <h3 className="text-xl font-bold mb-4 italic">"Sustainability is beautiful."</h3>
                    <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[85%]"></div>
                    </div>
                </div>

                {/* Menu List */}
                <div className="space-y-4">
                    {menuItems.map((item, i) => (
                        <button
                            key={i}
                            onClick={() => navigate(item.path)}
                            className="w-full flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 active:scale-95 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="size-10 bg-slate-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-primary transition-colors">
                                    <item.icon size={20} />
                                </div>
                                <span className="font-bold">{item.label}</span>
                            </div>
                            <ChevronRight size={20} className="text-slate-300 dark:text-gray-600 group-hover:text-primary transition-colors" />
                        </button>
                    ))}
                    <button
                        className="w-full flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 active:scale-95 transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="size-10 bg-slate-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-red-500/50">
                                <LogOut size={20} />
                            </div>
                            <span className="font-bold text-red-500/80">Log Out</span>
                        </div>
                    </button>
                </div>
            </main>

            {/* Bottom Tab Bar (Local instance for profile context) */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 glass-nav px-8 flex items-center justify-between z-50">
                <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined fill-1">analytics</span>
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
                <button onClick={() => navigate('/challenges')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="text-[10px] font-bold">Journey</span>
                </button>
            </nav>
        </div>
    );
}
