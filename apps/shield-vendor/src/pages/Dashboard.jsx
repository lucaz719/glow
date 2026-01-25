import React from 'react';

export default function Dashboard() {
    return (
        <div className="pb-24 md:pl-64 md:pb-0 font-sans text-slate-900 dark:text-white transition-all duration-300">
            {/* Mobile Top Navigation Bar */}
            <div className="sticky top-0 z-30 flex md:hidden items-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-4 py-4 justify-between border-b border-slate-200 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-[20px]">shield_moon</span>
                    </div>
                    <div>
                        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Glow-Shield</h2>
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

                {/* Stats Grid (2x2 on Mobile, 4x1 on Desktop) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                    <StatCard title="Today's Revenue" value="$1,240" trend="+12%" trendUp={true} />
                    <StatCard title="Active Bookings" value="12" trend="+3%" trendUp={true} />
                    <StatCard title="Credits Redeemed" value="45" trend="-2%" trendUp={false} />
                    <StatCard title="New Customers" value="8" trend="+15%" trendUp={true} />
                </div>

                {/* Section Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">Recent Activity</h2>
                    <button className="text-primary text-sm font-bold hover:text-primary/80 transition-colors">View All</button>
                </div>

                {/* Activity Feed List */}
                <div className="flex flex-col gap-3">
                    <ActivityItem
                        icon="event_available"
                        iconColor="text-primary"
                        bgColor="bg-primary/10"
                        title="Sarah J. checked in"
                        time="10:30 AM"
                        desc="HydraFacial Treatment • 10 mins ago"
                    />
                    <ActivityItem
                        icon="featured_seasonal_and_gifts"
                        iconColor="text-orange-500"
                        bgColor="bg-orange-500/10"
                        title="Glow-Serum Redeemed"
                        time="09:15 AM"
                        desc="500 points • 1 hour ago"
                    />
                    <ActivityItem
                        icon="verified"
                        iconColor="text-primary"
                        bgColor="bg-primary/10"
                        title="Michael R. Confirmed"
                        time="08:45 AM"
                        desc="Chemical Peel • 2 hours ago"
                    />
                    <ActivityItem
                        icon="person_add"
                        iconColor="text-emerald-500"
                        bgColor="bg-emerald-500/10"
                        title="New Profile: Elena W."
                        time="07:20 AM"
                        desc="Joined Glow-Shield Rewards"
                        opacity={true}
                    />
                </div>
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
