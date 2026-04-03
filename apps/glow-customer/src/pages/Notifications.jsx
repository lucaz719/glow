import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../services/MockDB';

const Notifications = ({ user }) => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = React.useState([]);

    React.useEffect(() => {
        const loadNotifications = async () => {
            if (!user) return;
            const userData = await MockDB.getUser(user.id);
            if (!userData) return;

            // 1. Routine Reminders
            const active = await MockDB.getActiveChallenges(user.id);
            const today = new Date().toLocaleDateString('en-CA');

            const pending = active.filter(c => {
                const completedDates = c.completedDays.map(d => typeof d === 'string' ? d : d.date);
                return !completedDates.includes(today);
            });

            const challengeNotifications = pending.map(c => {
                const [h, m] = c.reminderTime.split(':').map(Number);
                const reminderDate = new Date();
                reminderDate.setHours(h, m, 0, 0);
                const isPast = new Date() > reminderDate;

                return {
                    id: `c_${c.id}`,
                    type: "routine",
                    icon: isPast ? "alarm_on" : "schedule",
                    title: isPast ? "Selfie Overdue" : "Selfie Task",
                    message: isPast
                        ? `Missed your ${c.reminderTime} reminder for ${c.productName}. Log your Day ${c.completedDays.length + 1} proof now!`
                        : `Log your Day ${c.completedDays.length + 1} proof for ${c.productName} (Scheduled: ${c.reminderTime}).`,
                    time: isPast ? "OVERDUE" : "UPCOMING",
                    action: "Snap Selfie",
                    path: `/challenges?action=camera&challengeId=${c.id}`,
                    color: isPast ? "text-red-500" : "text-primary",
                    bg: isPast ? "bg-red-500/10" : "bg-primary/10"
                };
            });

            // 2. Low Stock Alerts
            const stockNotifications = (userData.pantry || []).map(p => {
                const challenge = active.find(c => c.productId === p.productId);
                if (!challenge || p.totalQuantity === undefined) return null;

                const daysLeft = Math.floor(p.totalQuantity / (challenge.dailyUsage || 1));
                if (daysLeft >= 3) return null;

                return {
                    id: `stock_${p.id}`,
                    type: "alert",
                    icon: "warning",
                    title: "Product Low Stock",
                    message: `Your ${p.name} is running low (~${daysLeft} days left). Reorder soon to maintain your journey!`,
                    time: daysLeft <= 0 ? "EXHAUSTED" : `${daysLeft} DAYS LEFT`,
                    action: "Shop Now",
                    path: "/marketplace",
                    color: "text-amber-500",
                    bg: "bg-amber-500/10"
                };
            }).filter(Boolean);

            // 3. Expiry Alerts
            const expiryNotifications = (userData.pantry || []).map(p => {
                if (!p.expiryDate) return null;
                const expiry = new Date(p.expiryDate);
                const diffDays = Math.ceil((expiry - new Date()) / (1000 * 60 * 60 * 24));
                if (diffDays >= 30) return null;

                return {
                    id: `expiry_${p.id}`,
                    type: "alert",
                    icon: "event_busy",
                    title: "Product Expiring",
                    message: `Your ${p.name} expires in ${diffDays} days! ${p.custodyStatus === 'Salon' ? 'Contact your salon to schedule a treatment.' : 'Prioritize its use soon.'}`,
                    time: diffDays <= 0 ? "EXPIRED" : `${diffDays} DAYS LEFT`,
                    action: p.custodyStatus === 'Salon' ? "Contact Salon" : "Check Pantry",
                    path: p.custodyStatus === 'Salon' ? "/booking" : "/pantry",
                    color: "text-red-500",
                    bg: "bg-red-500/10"
                };
            }).filter(Boolean);

            // 4. DB Notifications (Handoffs, Usage logs, etc)
            const dbNotifs = await MockDB.getNotifications(user.id);
            const formattedDbNotifs = (dbNotifs || []).map(n => {
                let icon = "info";
                let color = "text-primary";
                let bg = "bg-primary/10";
                let action = "View details";
                let path = "/pantry";

                if (n.type === 'HANDOFF_CONFIRMED') {
                    if (n.message.toLowerCase().includes('rejected')) {
                        icon = "cancel";
                        color = "text-red-500";
                        bg = "bg-red-500/10";
                        action = "View Pantry";
                    } else {
                        icon = "check_circle";
                        color = "text-green-500";
                        bg = "bg-green-500/10";
                        action = "View Custody";
                    }
                } else if (n.type === 'EXPIRY') {
                    icon = "warning";
                    color = "text-amber-500";
                    bg = "bg-amber-500/10";
                }

                return {
                    id: n.id,
                    type: "db_alert",
                    icon,
                    title: n.type === 'HANDOFF_CONFIRMED' ? (n.message.toLowerCase().includes('rejected') ? 'Handoff Rejected' : 'Handoff Confirmed') : 'Notification',
                    message: n.message,
                    time: new Date(n.date).toLocaleDateString(),
                    action,
                    path,
                    color,
                    bg,
                    isRead: n.isRead
                };
            });

            setNotifications([...challengeNotifications, ...stockNotifications, ...expiryNotifications, ...formattedDbNotifs]);
        };
        loadNotifications();
    }, [user]);

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans">
            <header className="sticky top-0 z-50 glass-header px-4 py-4 border-b border-slate-100 dark:border-zinc-800">
                <div className="flex items-center justify-between mx-auto">
                    <h1 className="font-display text-xl font-bold tracking-tight">Notifications</h1>
                    <button className="text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/70">
                        Mark all read
                    </button>
                </div>
            </header>

            <main className="px-4 py-6 space-y-4">
                {notifications.length === 0 ? (
                    <div className="text-center py-20">
                        <span className="material-symbols-outlined text-slate-200 text-6xl mb-4">notifications_off</span>
                        <p className="text-slate-500">All caught up!</p>
                    </div>
                ) : (
                    notifications.map((notification) => (
                        <div key={notification.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-sm flex gap-4 animate-in slide-in-from-bottom-2 duration-500">
                            <div className={`shrink-0 w-12 h-12 rounded-full ${notification.bg} flex items-center justify-center`}>
                                <span className={`material-symbols-outlined ${notification.color}`}>{notification.icon}</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-sm dark:text-white">{notification.title}</h3>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{notification.time}</span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mb-3">
                                    {notification.message}
                                </p>
                                <button
                                    onClick={() => navigate(notification.path)}
                                    className={`text-[10px] font-bold uppercase tracking-widest ${notification.color} px-3 py-1.5 rounded-lg border border-current/20 hover:bg-current/10 transition-colors`}
                                >
                                    {notification.action}
                                </button>
                            </div>
                        </div>
                    ))
                )}

                {notifications.length > 0 && (
                    <div className="text-center py-8">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">No more notifications</p>
                    </div>
                )}
            </main>

            {/* Bottom Nav (Consistent with other pages) */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800 px-6 py-3 flex justify-between items-center z-50 h-20">
                <button onClick={() => navigate('/pantry')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">inventory_2</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Pantry</span>
                </button>
                <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
                </button>
                <button onClick={() => navigate('/scan')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">verified</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Verify</span>
                </button>
                <button onClick={() => navigate('/notifications')} className="flex flex-col items-center gap-2 text-primary">
                    <span className="relative">
                        <span className="material-symbols-outlined font-variation-fill">notifications</span>
                        {notifications.filter(n => n.time === 'PENDING').length > 0 && (
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-zinc-900"></span>
                        )}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Alerts</span>
                </button>
                <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">person</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
                </button>
            </nav>
        </div>
    );
}

export default Notifications;
