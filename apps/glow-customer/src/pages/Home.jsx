import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAppContext } from '../context/AppContext';
import { MockDB } from '../services/MockDB';
import { Sparkles, Leaf, ChevronRight } from 'lucide-react';

const Home = ({ user }) => {
    const navigate = useNavigate();
    const { toggleTheme, isDark } = useTheme();
    const { walletBalance, communityProgress } = useAppContext();
    const [activeChallenges, setActiveChallenges] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);
    const [expiringItems, setExpiringItems] = useState([]);
    const [custodyItems, setCustodyItems] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [dbNotifs, setDbNotifs] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            if (user?.id) {
                const userData = await MockDB.getUser(user.id);
                const active = await MockDB.getActiveChallenges(user.id);
                setActiveChallenges(active);

                // Check for alerts
                if (userData?.pantry) {
                    const low = userData.pantry.filter(p => {
                        const challenge = active.find(c => c.productId === p.productId);
                        if (!challenge || p.totalQuantity === undefined) return false;
                        const daysLeft = Math.floor(p.totalQuantity / (challenge.dailyUsage || 1));
                        return daysLeft < 3;
                    });
                    setLowStockItems(low);

                    const expiring = userData.pantry.filter(p => {
                        if (p.totalQuantity === undefined || p.initialQuantity === undefined) return false;
                        const percentRemaining = (p.totalQuantity / p.initialQuantity) * 100;
                        // Product is "expiring" if less than 20% volume remains
                        return percentRemaining <= 20 && p.totalQuantity > 0;
                    });
                    setExpiringItems(expiring);

                    const inCustody = userData.pantry.filter(p => p.custodyStatus === 'Salon');
                    setCustodyItems(inCustody);
                }

                const bookingData = await MockDB.getBookings(user.id, 'customer');
                setBookings(bookingData);

                const notifs = await MockDB.getNotifications(user.id);
                setDbNotifs(notifs || []);
            }
        };
        loadData();

        // Listen for database changes
        window.addEventListener('storage', loadData);
        return () => window.removeEventListener('storage', loadData);
    }, [user?.id]);

    const getPendingChallenges = () => {
        const today = new Date().toLocaleDateString('en-CA');
        return activeChallenges.filter(c => {
            const completedDates = c.completedDays.map(d => typeof d === 'string' ? d : d.date);
            return !completedDates.includes(today);
        });
    };

    const pending = getPendingChallenges();

    const totalChallengeDays = activeChallenges.length * 30;
    const completedChallengeDays = activeChallenges.reduce((sum, c) => sum + (c.completedDays?.length || 0), 0);
    const progressPercent = totalChallengeDays > 0 ? Math.round((completedChallengeDays / totalChallengeDays) * 100) : 0;
    const dashOffset = 565.48 - (565.48 * progressPercent) / 100;
    const nextTask = pending.length > 0 ? pending[0] : null;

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
                        <h1 className="font-display text-lg font-bold leading-tight dark:text-white">{user?.name || 'Guest'}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={toggleTheme} className="size-10 flex items-center justify-center rounded-full bg-soft-rose dark:bg-zinc-800 text-deep-berry dark:text-white hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
                    </button>
                    <button
                        onClick={() => navigate('/notifications')}
                        className="relative size-10 flex items-center justify-center rounded-full bg-soft-rose dark:bg-zinc-800 text-deep-berry dark:text-white active:scale-95 transition-transform"
                    >
                        <span className="material-symbols-outlined">notifications</span>
                        {(pending.length > 0 || lowStockItems.length > 0 || expiringItems.length > 0 || dbNotifs.filter(n => !n.isRead).length > 0) && (
                            <span className="absolute top-2 right-2 size-2.5 bg-primary border-2 border-white dark:border-zinc-800 rounded-full animate-pulse"></span>
                        )}
                    </button>
                </div>
            </header>

            <main>
                {/* Low Stock Warning */}
                {lowStockItems.length > 0 && (
                    <div className="mx-6 mt-4 animate-in slide-in-from-top duration-500">
                        <div
                            onClick={() => navigate('/notifications')}
                            className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-3 cursor-pointer active:scale-95 transition-all"
                        >
                            <div className="size-10 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-600">
                                <span className="material-symbols-outlined">warning</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Stock Alert</p>
                                <p className="text-sm font-bold dark:text-white leading-tight mt-0.5">
                                    {lowStockItems.length === 1
                                        ? `${lowStockItems[0].name} is running low! (${lowStockItems[0].totalQuantity}${lowStockItems[0].unit} left)`
                                        : `${lowStockItems.length} products are running critically low!`}
                                </p>
                            </div>
                            <ChevronRight size={18} className="text-amber-500" />
                        </div>
                    </div>
                )}

                {/* Expiry Warning */}
                {expiringItems.length > 0 && (
                    <div className="mx-6 mt-4 animate-in slide-in-from-top duration-500">
                        <div
                            onClick={() => navigate('/notifications')}
                            className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-3 cursor-pointer active:scale-95 transition-all"
                        >
                            <div className="size-10 bg-red-500/20 rounded-lg flex items-center justify-center text-red-600">
                                <span className="material-symbols-outlined">event_busy</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-red-600">Low Volume Alert</p>
                                <p className="text-sm font-bold dark:text-white leading-tight mt-0.5">
                                    {expiringItems.length === 1
                                        ? `${expiringItems[0].name} is almost empty! (${expiringItems[0].totalQuantity}${expiringItems[0].unit} left)`
                                        : `${expiringItems.length} products have critically low volume!`}
                                </p>
                            </div>
                            <ChevronRight size={18} className="text-red-500" />
                        </div>
                    </div>
                )}
                {pending.length > 0 && (
                    <div className="mx-6 mt-6 animate-in slide-in-from-top duration-500">
                        <div
                            onClick={() => navigate('/challenges')}
                            className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-5 shadow-xl shadow-primary/20 relative overflow-hidden group active:scale-95 transition-all cursor-pointer"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
                                    <span className="text-xl font-black">{pending.length}</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-bold text-lg">Daily Entry Pending</h3>
                                    <p className="text-white/80 text-xs">
                                        {pending.length === 1
                                            ? `Log your progress for ${pending[0].productName}`
                                            : `You have ${pending.length} product journeys to log today!`}
                                    </p>
                                </div>
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white">
                                    <ChevronRight size={20} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bookings Status */}
                {bookings.filter(b => b.status === 'PENDING').length > 0 && (
                    <div className="mx-6 mt-4">
                        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-3">
                            <div className="size-10 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-600">
                                <span className="material-symbols-outlined">schedule</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Pending Booking</p>
                                <p className="text-sm font-bold dark:text-white leading-tight mt-0.5">
                                    {bookings.filter(b => b.status === 'PENDING').length} booking request(s) waiting for vendor approval.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
                {/* Hero Section: Progress Ring (Only if routines exist) */}
                {activeChallenges.length > 0 ? (
                    <section className="px-6 py-4 flex flex-col items-center">
                        <div className="relative size-56 flex items-center justify-center">
                            {/* SVG Progress Ring */}
                            <svg className="size-full">
                                <circle className="text-soft-rose dark:text-zinc-800" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeWidth="12"></circle>
                                <circle className="text-primary transition-all duration-1000 ease-out" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeDasharray="565.48" strokeDashoffset={dashOffset} strokeLinecap="round" strokeWidth="12" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}></circle>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-display text-5xl font-bold">{progressPercent}%</span>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Complete</p>
                            </div>
                        </div>
                        <div className="mt-4 text-center">
                            <h3 className="font-display text-xl font-bold">Daily Routine</h3>
                            <p className="text-primary text-sm font-medium">Keep it up! You're almost glowing.</p>
                        </div>
                    </section>
                ) : (
                    <section className="px-6 py-8">
                        <div className="bg-gradient-to-br from-soft-rose to-white dark:from-zinc-900 dark:to-zinc-950 rounded-[2.5rem] border border-primary/10 p-8 text-center shadow-sm">
                            <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
                                <Sparkles size={32} />
                            </div>
                            <h3 className="font-display text-2xl font-bold dark:text-white">Start Your Journey</h3>
                            <p className="text-slate-500 dark:text-zinc-400 text-sm mt-2 mb-6">You haven't started any product routines yet. Begin a 30-day journey to track your glow-up!</p>
                            <button
                                onClick={() => navigate('/pantry')}
                                className="bg-primary text-white font-bold px-8 py-3 rounded-full shadow-lg shadow-primary/25 active:scale-95 transition-all text-sm uppercase tracking-widest"
                            >
                                Open Pantry
                            </button>
                        </div>
                    </section>
                )}

                {/* Upcoming Bookings Section */}
                {bookings.filter(b => b.status === 'ACCEPTED').length > 0 && (
                    <section className="mb-6">
                        <div className="px-6 mb-3">
                            <h3 className="font-display text-lg font-bold flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-xl">event_available</span>
                                Upcoming Treatments
                            </h3>
                            <button onClick={() => navigate('/my-bookings')} className="text-xs font-bold text-primary">History</button>
                        </div>
                        <div className="flex flex-col gap-3 px-6">
                            {bookings.filter(b => b.status === 'ACCEPTED').map(booking => (
                                <div key={booking.id} className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 p-4 shadow-sm flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="size-12 bg-primary/10 rounded-xl flex flex-col items-center justify-center text-primary leading-none">
                                            <span className="text-[10px] font-bold uppercase">{booking.date?.split(',')[0]?.slice(0, 3)}</span>
                                            <span className="text-lg font-black">{booking.date?.match(/\d+/)?.[0]}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm dark:text-white leading-tight">{booking.serviceName}</h4>
                                            <p className="text-xs text-slate-500 mt-0.5">{booking.vendorName} • {booking.time}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] bg-green-500/10 text-green-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Confirmed</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* In Custody Horizontal Scroll (Conditionally Rendered) */}
                {custodyItems.length > 0 && (
                    <section className="mb-6">
                        <div className="px-6 mb-3 flex items-center justify-between">
                            <h3 className="font-display text-lg font-bold flex items-center gap-2">
                                <span className="material-symbols-outlined text-green-500 text-xl">storefront</span>
                                In Salon Custody
                            </h3>
                            <button onClick={() => navigate('/pantry')} className="text-xs font-bold text-primary">View All</button>
                        </div>
                        <div className="flex overflow-x-auto gap-4 px-6 pb-4 snap-x no-scrollbar">
                            {custodyItems.map(item => (
                                <div key={item.id} onClick={() => navigate('/pantry')} className="flex-none w-48 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 p-4 shadow-sm snap-start cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="size-10 bg-slate-50 dark:bg-zinc-800 rounded-lg shrink-0 flex items-center justify-center p-1">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm leading-tight dark:text-white line-clamp-2">{item.name}</p>
                                            <p className="text-[10px] text-slate-500 truncate">{item.brand}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs">
                                            <span className="font-medium text-slate-500 dark:text-slate-400">Remaining</span>
                                            <span className="font-bold text-primary">{item.totalQuantity}{item.unit}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-green-500"
                                                style={{ width: `${Math.round((item.totalQuantity / item.initialQuantity) * 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Next Task Widget */}
                {activeChallenges.length > 0 && (
                    <section className="px-6 mb-6">
                        {nextTask ? (
                            <div
                                onClick={() => navigate('/challenges')}
                                className="bg-indigo-600 rounded-3xl p-5 text-white shadow-lg shadow-indigo-600/20 flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="size-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                        <span className="material-symbols-outlined text-white">auto_awesome</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-0.5">Next Task • {nextTask.reminderTime || 'Anytime'}</p>
                                        <h3 className="text-lg font-bold">{nextTask.productName}</h3>
                                    </div>
                                </div>
                                <span className="material-symbols-outlined">chevron_right</span>
                            </div>
                        ) : (
                            <div className="bg-emerald-600 rounded-3xl p-5 text-white shadow-lg shadow-emerald-600/20 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                        <span className="material-symbols-outlined text-white">task_alt</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">All Caught Up!</h3>
                                        <p className="text-xs opacity-80 mt-0.5">You've completed all routines for today.</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                )}

                {/* Routine Checklist (Prioritized) */}
                <section className="px-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display text-lg font-bold">Today's Routine</h3>
                        <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">{activeChallenges.length - pending.length} / {activeChallenges.length} Tasks</span>
                    </div>
                    {activeChallenges.length > 0 ? (
                        <div className="space-y-3">
                            {activeChallenges.map(c => (
                                <ChecklistItem
                                    key={c.id}
                                    icon="auto_awesome"
                                    name={c.productName}
                                    phase={`Reminder: ${c.reminderTime}`}
                                    checked={!pending.find(p => p.id === c.id)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-center flex flex-col items-center gap-3">
                            <div className="size-12 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-400">
                                <span className="material-symbols-outlined">inventory_2</span>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-600 dark:text-slate-300">No active routines</p>
                                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Start a 30-day journey from your Pantry to see your routine here.</p>
                            </div>
                            <button onClick={() => navigate('/pantry')} className="mt-2 text-xs font-bold text-primary px-4 py-2 bg-primary/10 rounded-full">Go to Pantry</button>
                        </div>
                    )}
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
                        <div onClick={() => navigate('/search')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer text-primary">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="material-symbols-outlined">spa</span>
                            </div>
                            <span className="text-xs font-bold text-center">Find<br />Salon</span>
                        </div>
                        <div onClick={() => navigate('/my-bookings')} className="flex-none w-32 aspect-square rounded-xl border border-soft-rose dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col items-center justify-center gap-2 shadow-sm snap-center active:scale-95 transition-transform cursor-pointer text-primary">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="material-symbols-outlined">calendar_month</span>
                            </div>
                            <span className="text-xs font-bold text-center">My<br />Bookings</span>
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
