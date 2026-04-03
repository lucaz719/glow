import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ vendor }) {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ revenue: 0, bookings: 0, credits: 0, customers: 0 });
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const loadVendorData = async () => {
            if (!vendor) return;
            const db = await MockDB.getDB();

            const requests = db.custodyRequests.filter(r => r.vendorId === vendor.id);
            const bookings = (db.bookings || []).filter(b => b.vendorId === vendor.id);
            const acceptedCustody = requests.filter(r => r.status === 'ACCEPTED');
            const acceptedBookings = bookings.filter(b => b.status === 'ACCEPTED');
            const uniqueCustomers = new Set([...requests.map(r => r.customerId), ...bookings.map(b => b.customerId)]).size;

            setStats({
                revenue: (acceptedCustody.length * 120) + (acceptedBookings.length * 1500),
                bookings: bookings.filter(b => b.status === 'PENDING' || b.status === 'ACCEPTED').length,
                credits: (acceptedCustody.length * 500) + (acceptedBookings.length * 1000),
                customers: uniqueCustomers
            });

            const custodyActivities = requests.map(r => ({
                id: r.id,
                icon: r.status === 'ACCEPTED' ? 'verified' : r.status === 'REJECTED' ? 'cancel' : 'pending_actions',
                iconColor: r.status === 'ACCEPTED' ? 'text-primary' : r.status === 'REJECTED' ? 'text-red-500' : 'text-amber-500',
                bgColor: r.status === 'ACCEPTED' ? 'bg-primary/10' : r.status === 'REJECTED' ? 'bg-red-500/10' : 'bg-amber-500/10',
                title: `${r.customerName} Handoff`,
                time: new Date(r.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                desc: `${r.itemName} • ${r.status} • ${new Date(r.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}`,
                date: r.date,
                opacity: r.status === 'REJECTED'
            }));

            const bookingActivities = bookings
                .filter(b => b.status !== 'CANCELLED')
                .map(b => ({
                    id: b.id,
                    icon: b.status === 'ACCEPTED' ? 'calendar_today' : b.status === 'COMPLETED' ? 'check_circle' : b.status === 'DENIED' ? 'event_busy' : 'event_repeat',
                    iconColor: b.status === 'ACCEPTED' ? 'text-primary' : b.status === 'COMPLETED' ? 'text-emerald-500' : b.status === 'DENIED' ? 'text-red-500' : 'text-amber-500',
                    bgColor: b.status === 'ACCEPTED' ? 'bg-primary/10' : b.status === 'COMPLETED' ? 'bg-emerald-500/10' : b.status === 'DENIED' ? 'bg-red-500/10' : 'bg-amber-500/10',
                    title: `${b.customerName} Booking`,
                    time: new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    desc: `${b.serviceName} • ${b.status} • ${b.date}`,
                    date: b.createdAt,
                    opacity: b.status === 'DENIED'
                }));

            const combined = [...custodyActivities, ...bookingActivities]
                .sort((a, b) => new Date(b.date) - new Date(a.date));

            setActivities(combined);
        };

        loadVendorData();
        window.addEventListener('storage', loadVendorData);
        return () => window.removeEventListener('storage', loadVendorData);
    }, [vendor]);

    return (
        <div className="pb-24 md:pb-0 font-sans text-slate-900 dark:text-white transition-all duration-300">
            {/* Mobile Top Navigation Bar */}
            <div className="sticky top-0 z-30 flex md:hidden items-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-4 py-4 justify-between border-b border-slate-200 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-[20px]">shield_moon</span>
                    </div>
                    <div>
                        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">{vendor?.name || 'Glow-Shield'}</h2>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Vendor Management</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-300">
                        <span className="material-symbols-outlined text-[22px]">notifications</span>
                    </button>
                    <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBTg1kdAp_q9KjkHS_O_YkNOVffSBheNBvFEDfR2iyFZLURuNUitcZQj1kAriNasnUtG15506XMgqd-_2pr0kHzA6oDdDhrtT_-t21fFDau3OaxCcmEGy9ZnBe5dwzJ_x_gasdfn2Z4DkEkqcCvRCA-WIw55C9h0RQS25WE0j2cofUBkimhQejW_D-8lhC22DiT0p2CdAIIbcwnNUEbwCSiXxWH5ORenvR6Cr5Is7gpvciB6hUYDTYNb4V2blhQ8xz7zOYrvxM34b-6")' }}></div>
                </div>
            </div>

            <main className="p-4 md:p-8">
                {/* Dashboard Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Summary for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                    <StatCard title="Total Revenue" value={`$${stats.revenue.toLocaleString()}`} trend="Real-time" trendUp={true} />
                    <StatCard title="Active Bookings" value={stats.bookings} trend="Live" trendUp={true} />
                    <StatCard title="Credits Redeemed" value={stats.credits} trend="Platform" trendUp={false} />
                    <StatCard title="Unique Guests" value={stats.customers} trend="Captured" trendUp={true} />
                </div>

                {(() => {
                    const pendingCount = activities.filter(a => a.title?.includes('Booking') && a.desc?.includes('PENDING')).length;
                    if (pendingCount === 0) return null;
                    return (
                        <div className="mb-6 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-4">
                            <div className="size-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                                <span className="material-symbols-outlined">notifications_active</span>
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-amber-500 text-sm">
                                    {pendingCount} Pending Booking {pendingCount === 1 ? 'Request' : 'Requests'}
                                </p>
                                <p className="text-xs text-amber-500/70 mt-0.5">Customers are waiting for your response.</p>
                            </div>
                            <button
                                onClick={() => navigate('/bookings')}
                                className="text-[10px] font-black uppercase tracking-widest text-amber-500 bg-amber-500/20 px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-amber-500/30 transition-colors"
                            >
                                Review →
                            </button>
                        </div>
                    );
                })()}

                {/* Today's Attention Needed Section (PENDING & ACCEPTED) */}
                {(() => {
                    const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
                    const todayAttention = activities.filter(a =>
                        a.title?.includes('Booking') &&
                        (a.desc?.includes('PENDING') || a.desc?.includes('ACCEPTED')) &&
                        a.desc?.includes(todayStr)
                    );

                    if (todayAttention.length === 0) return null;

                    return (
                        <section className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-slate-900 dark:text-white text-lg font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-amber-500">pending_actions</span>
                                    Today's Attention Needed
                                </h2>
                                <span className="text-[10px] font-bold bg-amber-500/10 text-amber-600 px-2 py-1 rounded-full">{todayAttention.length} ACTIVE</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {todayAttention.map(item => {
                                    const isPending = item.desc.includes('PENDING');
                                    return (
                                        <div key={item.id} className={`bg-white dark:bg-zinc-900 border ${isPending ? 'border-amber-500/20' : 'border-primary/20'} rounded-2xl p-4 shadow-sm hover:shadow-md transition-all relative overflow-hidden group`}>
                                            <div className="absolute top-0 right-0 p-2">
                                                <span className={`text-[10px] ${isPending ? 'bg-amber-500/10 text-amber-600' : 'bg-primary/10 text-primary'} px-2 py-0.5 rounded-full font-bold uppercase`}>
                                                    {isPending ? 'Pending' : 'Accepted'}
                                                </span>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <div className={`size-10 ${isPending ? 'bg-amber-500/10 text-amber-500' : 'bg-primary/10 text-primary'} rounded-xl flex items-center justify-center shrink-0`}>
                                                    <span className="material-symbols-outlined text-xl">{isPending ? 'person' : 'event_available'}</span>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-bold text-slate-900 dark:text-white truncate">{item.title.replace(' Booking', '')}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc.split(' • ')[0]}</p>
                                                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-zinc-800">
                                                        <span className="material-symbols-outlined text-[14px] text-slate-400">schedule</span>
                                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => navigate('/bookings')}
                                                className={`mt-4 block w-full py-2 ${isPending ? 'bg-amber-500 hover:bg-amber-600' : 'bg-primary hover:bg-gold'} text-white text-center rounded-xl text-xs font-bold transition-colors`}
                                            >
                                                {isPending ? 'Review Request' : 'Manage Booking'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    );
                })()}

                {/* Daily Performance (Logged) Section (COMPLETED) */}
                {(() => {
                    const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

                    const todayCompleted = activities.filter(a =>
                        a.title?.includes('Booking') &&
                        a.desc?.includes('COMPLETED') &&
                        a.desc?.includes(todayStr)
                    );

                    if (todayCompleted.length === 0) return (
                        <div className="p-8 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800">
                            <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-zinc-700 mb-2">payments</span>
                            <p className="text-slate-500 font-medium">No earnings logged for today yet.</p>
                            <p className="text-xs text-slate-400 mt-1">Complete bookings to see them here.</p>
                        </div>
                    );

                    return (
                        <section className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-slate-900 dark:text-white text-lg font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-emerald-500">receipt_long</span>
                                    Logged Earnings (Today)
                                </h2>
                                <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-600 px-2 py-1 rounded-full uppercase tracking-tighter">Settled</span>
                            </div>
                            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
                                {todayCompleted.map((item, idx) => (
                                    <div key={item.id} className={`p-4 flex items-center justify-between ${idx !== 0 ? 'border-t border-slate-50 dark:border-zinc-800/50' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            <div className="size-10 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600">
                                                <span className="material-symbols-outlined text-xl">check_circle</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-slate-900 dark:text-white">{item.title.replace(' Booking', '')}</p>
                                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">
                                                    {item.desc.split(' • ')[0]} • {item.time}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-emerald-600 leading-none">+$1,500</p>
                                            <p className="text-[8px] text-emerald-600/50 font-bold uppercase tracking-widest mt-1">Captured</p>
                                        </div>
                                    </div>
                                ))}
                                <div className="p-4 bg-emerald-500/5 border-t border-emerald-500/10 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <p className="text-[10px] font-black text-emerald-600/60 uppercase tracking-[0.2em]">Summary</p>
                                        <p className="text-xs font-bold text-emerald-700">Daily Net Earnings</p>
                                    </div>
                                    <p className="text-2xl font-black text-emerald-600">${(todayCompleted.length * 1500).toLocaleString()}</p>
                                </div>
                            </div>
                        </section>
                    );
                })()}
            </main>
        </div>
    );
}

const StatCard = ({ title, value, trend, trendUp }) => (
    <div className="flex flex-col gap-2 rounded-xl p-4 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-sm hover:border-primary/20 transition-colors">
        <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{title}</p>
        <p className="text-primary tracking-tight text-2xl font-bold leading-tight">{value}</p>
        <div className="flex items-center gap-1">
            <span className={`material-symbols-outlined text-sm ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
                {trendUp ? 'trending_up' : 'trending_down'}
            </span>
            <p className={`text-xs font-bold leading-normal ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>{trend}</p>
        </div>
    </div>
);

const ActivityItem = ({ icon, iconColor, bgColor, title, time, desc, opacity }) => (
    <div className={`flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-sm ${opacity ? 'opacity-70' : ''} hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors`}>
        <div className={`${iconColor} flex items-center justify-center rounded-lg ${bgColor} shrink-0 size-12`}>
            <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex flex-1 flex-col justify-center min-w-0">
            <div className="flex items-center justify-between gap-2">
                <p className="text-slate-900 dark:text-white text-base font-semibold truncate">{title}</p>
                <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-wider shrink-0">{time}</p>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal line-clamp-1">{desc}</p>
        </div>
    </div>
);
