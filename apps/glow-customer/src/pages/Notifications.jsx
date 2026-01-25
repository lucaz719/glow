import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
    const navigate = useNavigate();

    // Mock Pantry Data (Shared with Pantry.jsx for simulation)
    const pantryItems = [
        { id: 2, name: "Crème de la Mer", expiry: "14 days", fill: 15, status: "warning" },
        { id: 4, name: "Protini Cream", expiry: "Expired", fill: 100, status: "critical" }
    ];

    // Generate Notifications based on pantry data
    const generatedNotifications = [
        {
            id: 1,
            type: "alert",
            icon: "warning",
            title: "Product Expiring Soon",
            message: "Your Crème de la Mer expires in 14 days. Use it in your PM routine!",
            time: "2 hours ago",
            action: "View Pantry",
            path: "/pantry",
            color: "text-amber-500",
            bg: "bg-amber-500/10"
        },
        {
            id: 2,
            type: "refill",
            icon: "water_drop",
            title: "Refill Needed",
            message: "Crème de la Mer is running low (15%). Order a refill to avoid gaps.",
            time: "1 day ago",
            action: "Order Refill",
            path: "/marketplace",
            color: "text-primary",
            bg: "bg-primary/10"
        },
        {
            id: 3,
            type: "routine",
            icon: "calendar_month",
            title: "Log Your Routine",
            message: "Consistency is key! You haven't logged your AM routine yet.",
            time: "3 hours ago",
            action: "Log Now",
            path: "/scheduler",
            color: "text-blue-400",
            bg: "bg-blue-400/10"
        }
    ];

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans">
            <header className="sticky top-0 z-50 glass-header px-4 py-4">
                <div className="flex items-center justify-between mx-auto">
                    <h1 className="font-display text-xl font-bold tracking-tight">Notifications</h1>
                    <button className="text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/70">
                        Mark all read
                    </button>
                </div>
            </header>

            <main className="px-4 py-6 space-y-4">
                {generatedNotifications.map((notification) => (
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
                ))}

                <div className="text-center py-8">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">No more notifications</p>
                </div>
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
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-zinc-900"></span>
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
