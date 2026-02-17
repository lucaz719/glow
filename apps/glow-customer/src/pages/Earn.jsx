import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Calendar, Share2, ArrowLeft, Star, Zap, Users, Gift } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';

export default function Earn() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark font-sans text-[#191013] dark:text-gray-100 transition-colors">
            <PageHeader title="Earn Credits" />

            <div className="max-w-md mx-auto">
                {/* Stats Section */}
                <div className="p-4">
                    <div className="flex flex-col gap-2 rounded-xl p-8 bg-white dark:bg-zinc-900 border border-primary/5 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <p className="text-primary font-medium tracking-wide uppercase text-xs z-10">Your Glow Balance</p>
                        <div className="flex items-baseline gap-2 z-10">
                            <p className="font-display text-4xl font-bold leading-tight">2,450</p>
                            <p className="text-lg font-medium opacity-80">Credits</p>
                        </div>
                    </div>
                </div>

                {/* Milestones Section */}
                <div className="px-4 py-2">
                    <div className="flex items-center justify-between pb-2">
                        <h3 className="font-display text-lg font-bold">Current Milestones</h3>
                        <button className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline">View All</button>
                    </div>
                    <div className="flex flex-col gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border border-black/5">
                        <div className="flex flex-col gap-3">
                            <div className="flex gap-6 justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-xl">workspace_premium</span>
                                    <p className="font-display text-base font-semibold">7-Day Streak</p>
                                </div>
                                <p className="text-sm font-medium opacity-70">5/7 days</p>
                            </div>
                            <div className="h-2 rounded-full bg-primary/10 overflow-hidden">
                                <div className="h-full bg-primary" style={{ width: '71.4%' }}></div>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-xs text-primary">auto_awesome</span>
                                <p className="text-primary/80 text-xs font-medium">Log your routine for 2 more days for a 50 credit bonus!</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ways to Earn - Bento Grid */}
                <div className="px-4 pt-6">
                    <h3 className="font-display text-lg font-bold pb-4">Ways to Earn</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {/* Large Featured Card */}
                        <div className="col-span-2 flex flex-col justify-between p-6 rounded-xl bg-primary text-white shadow-lg overflow-hidden relative group cursor-pointer active:scale-[0.98] transition-all">
                            <div className="absolute -right-4 -top-4 size-32 bg-white/10 rounded-full blur-2xl transition-transform group-hover:scale-150 duration-500"></div>
                            <div className="relative z-10">
                                <div className="flex justify-between items-start">
                                    <span className="material-symbols-outlined text-3xl">diversity_3</span>
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold border border-white/20">+100 Credits</span>
                                </div>
                                <h4 className="font-display text-2xl font-bold mt-4 leading-tight">Refer a Friend</h4>
                                <p className="text-white/80 text-sm mt-2">Give 20% off, get 100 credits when they make their first purchase.</p>
                            </div>
                            <button className="relative z-10 mt-6 bg-white text-primary font-bold py-3 rounded-lg text-sm w-full shadow-sm hover:bg-gray-50 transition-colors">
                                Invite Friends
                            </button>
                        </div>

                        {/* Small Card 1 */}
                        <Link to="/" className="flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-zinc-900 border border-primary/5 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">spa</span>
                                </div>
                                <span className="text-xs font-bold text-primary">+5</span>
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-sm leading-tight">Complete Routine</h4>
                                <p className="text-[10px] mt-1 opacity-70">Log AM/PM skin care</p>
                            </div>
                        </Link>

                        {/* Small Card 2 */}
                        <div onClick={() => navigate('/recycling')} className="flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-zinc-900 border border-primary/5 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">recycling</span>
                                </div>
                                <span className="text-xs font-bold text-primary">+30</span>
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-sm leading-tight">Recycle Empty</h4>
                                <p className="text-[10px] mt-1 opacity-70">Scan packaging to recycle</p>
                            </div>
                        </div>

                        {/* Medium Card - Educational */}
                        <div className="col-span-2 flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-black/5 shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                            <div className="size-16 shrink-0 rounded-lg overflow-hidden bg-gray-200">
                                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBWDL4pn1lEi-SD3WA36l9UwG56sWkkhONvgqzGMzLJgnYEOPF_e9HN_5LI8k2sOS2EMU8lOBoTujmrCEjajGD9i49i2MGuZ7EoC2eudZTH4WTF123emuoBPZCY6Vlk4m7mkKDSHYZSOMo7lkKwaGizTlc-mlIZN_DnAG171HT3czeC_jRL-3zWTyjwCR9CECLuphFFtijFiJSziW0Ie5Ot6v-jtwNG1psi_4yGpLr6OogOMYZzua3Ood5KblkUjtd4ZTFXm5TRgXkN")' }}></div>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-display font-bold text-sm">Sunscreen Myths</h4>
                                    <span className="text-[10px] font-bold text-primary">+10 Credits</span>
                                </div>
                                <p className="text-[11px] leading-relaxed opacity-70 mb-2">Learn why SPF is essential even on rainy days.</p>
                                <div className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[14px] text-primary">auto_stories</span>
                                    <span className="text-[10px] font-semibold text-primary">3 min read</span>
                                </div>
                            </div>
                        </div>

                        {/* Log Skin Photo */}
                        <Link to="/scan" className="col-span-2 flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-primary/5 shadow-sm hover:shadow-md transition-shadow">
                            <div className="size-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-white text-2xl">add_a_photo</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-display font-bold text-sm">Log Skin Photo</h4>
                                <p className="text-[11px] opacity-70">Daily progress tracking</p>
                            </div>
                            <div className="bg-primary/20 px-3 py-1 rounded-full">
                                <span className="text-xs font-bold text-primary">+15</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Floating Action Hint */}
            <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-xs z-40">
                <div className="bg-primary/95 text-white px-4 py-2 rounded-full shadow-lg flex items-center justify-center gap-2 animate-bounce">
                    <span className="material-symbols-outlined text-sm">timer</span>
                    <span className="text-[10px] font-bold tracking-wide uppercase">2x Weekend Bonus Active!</span>
                </div>
            </div>

            {/* Bottom Nav Bar */}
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
                <button onClick={() => navigate('/wallet')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined font-variation-normal">account_balance_wallet</span>
                    <span className="text-[10px] font-bold tracking-tight">Wallet</span>
                </button>
            </nav>
        </div>
    );
}
