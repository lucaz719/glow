import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAppContext } from '../context/AppContext';
import { Sparkles, Leaf } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const { toggleTheme, isDark } = useTheme();
    const { walletBalance, communityProgress } = useAppContext();

    return (
        <div className="pb-24">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass-header">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="size-11 rounded-full border-2 border-primary p-0.5">
                            <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCgRhEXjnRlEVNCcMQqYowypYz-0pZ8dUeaXgqmEwDPR7onwYbJk3cWQmiDgzellNITg5K4vs8_HHPgIjp5Rb_Em8UEKPU44OVXkmyiG55Ih1Nluag_yOknszY9dvYPO14XNz7126CA4kj6J7p1m_qY17k4CAQCgHinywCMsjFgDCoqzE_Rq9dt2qbk0ly8DYgDc5qzy99Y_3BldWP2rgHLyJOwmOoXhICbVxU9HV55b8VyZeWvqvdQDcKPrI991FUOrhCc7foaPT4a")' }}></div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-accent-gold rounded-full px-1.5 py-0.5 border-2 border-white dark:border-background-dark flex items-center gap-0.5">
                            <span className="material-symbols-outlined text-[12px] fill-1 text-white">local_fire_department</span>
                            <span className="text-[10px] font-bold text-white">7</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Good Morning</p>
                        <h1 className="font-display text-lg font-bold leading-tight dark:text-white">Elena Rose</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={toggleTheme} className="size-10 flex items-center justify-center rounded-full bg-soft-rose dark:bg-zinc-800 text-deep-berry dark:text-white hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
                    </button>
                    <button className="relative size-10 flex items-center justify-center rounded-full bg-soft-rose dark:bg-zinc-800 text-deep-berry dark:text-white">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-2 right-2 size-2.5 bg-primary border-2 border-white dark:border-zinc-800 rounded-full"></span>
                    </button>
                </div>
            </header>

            <main>
                {/* Hero Section: Progress Ring */}
                <section className="px-6 py-4 flex flex-col items-center">
                    <div className="relative size-56 flex items-center justify-center">
                        {/* SVG Progress Ring */}
                        <svg className="size-full">
                            <circle className="text-soft-rose dark:text-zinc-800" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeWidth="12"></circle>
                            <circle className="text-primary transition-all duration-1000 ease-out" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeDasharray="565.48" strokeDashoffset="197.91" strokeLinecap="round" strokeWidth="12" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="font-display text-5xl font-bold">65%</span>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Complete</p>
                        </div>
                    </div>
                    <div className="mt-4 text-center">
                        <h3 className="font-display text-xl font-bold">Daily Routine</h3>
                        <p className="text-primary text-sm font-medium">Keep it up! You're almost glowing.</p>
                    </div>
                </section>

                {/* Next Task Widget */}
                <section className="px-6 mb-6">
                    <div
                        onClick={() => navigate('/scheduler')}
                        className="bg-indigo-600 rounded-3xl p-5 text-white shadow-lg shadow-indigo-600/20 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-white">dark_mode</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-0.5">Next Task • 9:00 PM</p>
                                <h3 className="text-lg font-bold">Night Retinol</h3>
                            </div>
                        </div>
                        <span className="material-symbols-outlined">chevron_right</span>
                    </div>
                </section>

                {/* Routine Checklist (Prioritized) */}
                <section className="px-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display text-lg font-bold">Today's Routine</h3>
                        <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">3 / 5 Tasks</span>
                    </div>
                    <div className="space-y-3">
                        <ChecklistItem icon="water_drop" name="Gentle Cleanser" phase="Morning Phase" checked={true} />
                        <ChecklistItem icon="light_mode" name="Vitamin C Serum" phase="Morning Phase" checked={true} />
                        <ChecklistItem icon="wb_sunny" name="SPF 50 Shield" phase="Morning Phase" checked={true} />
                        <ChecklistItem icon="dark_mode" name="Night Retinol" phase="Evening Phase" checked={false} />
                    </div>
                </section>

                {/* Quick Actions Carousel */}
                <section className="mb-8">
                    <h3 className="font-display text-lg font-bold px-6 mb-4">Quick Tools</h3>
                    <div className="flex overflow-x-auto gap-4 px-6 pb-4 snap-x no-scrollbar">
                        <div onClick={() => navigate('/scan')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">barcode_scanner</span>
                            </div>
                            <span className="text-xs font-bold text-center">Scan<br />Product</span>
                        </div>
                        <div onClick={() => navigate('/pantry')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">inventory_2</span>
                            </div>
                            <span className="text-xs font-bold text-center">View<br />Pantry</span>
                        </div>
                        <div onClick={() => navigate('/recycling')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer text-green-600">
                            <div className="size-12 rounded-full bg-green-500/10 flex items-center justify-center">
                                <span className="material-symbols-outlined">eco</span>
                            </div>
                            <span className="text-xs font-bold text-center">Recycle<br />& Earn</span>
                        </div>
                        <div onClick={() => navigate('/challenges')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer text-primary">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <Sparkles size={20} />
                            </div>
                            <span className="text-xs font-bold text-center">Visual<br />Journey</span>
                        </div>
                    </div>
                </section>

                {/* Community Impact Snippet */}
                <section className="px-6 mb-4">
                    <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-10 bg-green-500/20 rounded-lg flex items-center justify-center text-green-600">
                                <Leaf size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-green-600">Community Impact</p>
                                <p className="text-sm font-bold dark:text-white">{communityProgress.totalRecycled} Bottles Recycled</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/recycling')} className="text-xs font-bold text-green-600 hover:underline">Join Loop</button>
                    </div>
                </section>
            </main>

            {/* Floating Glow Credits */}
            <Link to="/wallet" className="fixed bottom-24 right-6 z-40 block active:scale-95 transition-transform">
                <div className="flex items-center gap-2 bg-gradient-to-r from-accent-gold to-primary px-4 py-2 rounded-full shadow-lg text-white">
                    <span className="material-symbols-outlined text-[18px] fill-1">stars</span>
                    <span className="text-sm font-bold">{walletBalance.toLocaleString()} GC</span>
                </div>
            </Link>

            {/* Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 glass-nav px-8 flex items-center justify-between z-50">
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined fill-1">home</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">analytics</span>
                    <span className="text-[10px] font-bold">Profile</span>
                </button>
                <div className="relative -top-6">
                    <button onClick={() => navigate('/scan')} className="size-14 rounded-full bg-primary shadow-xl shadow-primary/40 flex items-center justify-center text-white active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-3xl">add</span>
                    </button>
                </div>
                <button onClick={() => navigate('/marketplace')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">shopping_bag</span>
                    <span className="text-[10px] font-bold">Shop</span>
                </button>
                <button onClick={() => navigate('/challenges')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="text-[10px] font-bold">Journey</span>
                </button>
            </nav>
        </div>
    );
};

const ChecklistItem = ({ icon, name, phase, checked }) => (
    <div className={`flex items-center justify-between p-4 rounded-xl bg-white dark:bg-zinc-900 border border-soft-rose dark:border-zinc-800 shadow-sm ${!checked ? 'opacity-70' : ''}`}>
        <div className="flex items-center gap-4">
            <div className="size-10 rounded-lg bg-soft-rose dark:bg-zinc-800 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <div>
                <p className="font-bold text-sm">{name}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wide">{phase}</p>
            </div>
        </div>
        <button className={`size-7 rounded-full flex items-center justify-center text-white ${checked ? 'bg-primary' : 'border-2 border-soft-rose dark:border-zinc-700'}`}>
            {checked && <span className="material-symbols-outlined text-[20px]">check</span>}
        </button>
    </div>
);

export default Home;
