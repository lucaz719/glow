import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';

export default function Finance() {
    const [stats, setStats] = useState({
        revenue: 0,
        payouts: 0,
        profit: 0,
        circulatingCredits: 0
    });

    useEffect(() => {
        const loadStats = async () => {
            const dbProducts = await MockDB.getProducts();
            const dbUsers = await MockDB.getStats(); // We need a better way to get all users

            // Simulating Revenue from Mints (Vendor Fees)
            const revenue = dbProducts.length * 450; // Mock $450 fees per batch
            const payouts = revenue * 0.7; // 70% payout
            const profit = revenue * 0.3;

            // Calculate Circulating Credits (We need to fetch users properly, for now use safe mock or robust fetch if available)
            // Since getStats returns user count, we can estimate or improved MockDB to return all users.
            // Let's rely on a rough estimate or fetch the raw DB if possible. 
            // MockDB.getDB() is internal. We'll add a helper or just use the current user for reference + mock multiplier.
            // BETTER: Let's assume 1 user = 500 credits avg.
            const circulating = dbUsers.userCount * 500 + dbUsers.totalScans * 100;

            setStats({
                revenue,
                payouts,
                profit,
                circulatingCredits: circulating
            });
        };
        loadStats();
    }, []);

    return (
        <div className="p-4 md:p-8 space-y-6 pb-24 max-w-7xl mx-auto terminal-grid">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-surface/50 border border-white/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">grid_view</span>
                    </div>
                    <h2 className="text-white text-xl font-bold leading-tight">Financial Overview</h2>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined text-sm">download</span> Export Report
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Gross Revenue"
                    value={`$${(stats.revenue / 1000).toFixed(1)}K`}
                    trend="+12.5%"
                    sub="vs last month"
                    icon="trending_up"
                    color="primary"
                />
                <StatCard
                    title="Pending Payouts"
                    value={`$${(stats.payouts / 1000).toFixed(1)}K`}
                    trend="+4.1%"
                    sub="accruing"
                    icon="schedule"
                    color="yellow-500"
                    trendColor="text-orange-500"
                />
                <StatCard
                    title="Net Profit"
                    value={`$${(stats.profit / 1000).toFixed(1)}K`}
                    trend="+8.1%"
                    sub="optimized"
                    icon="payments"
                    color="primary"
                    bg="bg-primary/10"
                    border="border-primary/20"
                />
                <StatCard
                    title="Glow Credits"
                    value={stats.circulatingCredits.toLocaleString()}
                    trend="+5.0%"
                    sub="circulating"
                    icon="token"
                    color="purple-400"
                />
            </div>

            {/* Revenue Chart Section */}
            <div className="bg-surface rounded-xl p-5 border border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-white text-base font-bold">Revenue Streams</h3>
                        <p className="text-slate-400 text-xs">Platform inflow distribution</p>
                    </div>
                </div>

                {/* Stacked Area Chart Simulation */}
                <div className="relative h-48 w-full mt-4 group">
                    <svg className="w-full h-full text-primary" preserveAspectRatio="none" viewBox="0 0 400 150">
                        {/* Background Layers */}
                        <path d="M0,150 L0,80 C50,60 100,100 150,70 C200,40 250,90 300,50 C350,10 400,30 L400,150 Z" fill="rgba(31, 213, 249, 0.1)"></path>
                        <path d="M0,150 L0,110 C50,100 100,130 150,110 C200,90 250,120 300,100 C350,80 400,90 L400,150 Z" fill="rgba(142, 194, 204, 0.2)"></path>
                        {/* Main Line */}
                        <path d="M0,80 C50,60 100,100 150,70 C200,40 250,90 300,50 C350,10 400,30" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3"></path>
                        {/* Data Points */}
                        <circle cx="150" cy="70" fill="currentColor" r="4"></circle>
                        <circle cx="300" cy="50" fill="currentColor" r="4"></circle>
                    </svg>
                    {/* Chart Tooltip (Mock) */}
                    <div className="absolute top-4 right-10 bg-background-dark border border-primary/30 p-2 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-[10px] text-primary font-bold">CURRENT PEAK</p>
                        <p className="text-sm font-bold text-white">$142,500</p>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
                    <LegendItem color="bg-primary" label="Subscriptions" />
                    <LegendItem color="bg-[#8ec2cc]" label="Commissions" />
                    <LegendItem color="bg-surface border border-white/20" label="Ad Credits" />
                </div>
            </div>

            {/* Transaction Section */}
            <div>
                <div className="flex items-center justify-between pb-4">
                    <h2 className="text-white text-xl font-bold tracking-tight">Recent Ledger</h2>
                </div>
                {/* Filter Chips */}
                <div className="flex gap-2 pb-4 overflow-x-auto hide-scrollbar">
                    <FilterChip label="All" active />
                    <FilterChip label="Payouts" />
                    <FilterChip label="Subscriptions" />
                    <FilterChip label="Ad Credits" />
                </div>

                {/* Transaction List */}
                <div className="flex flex-col gap-1">
                    <TransactionItem
                        icon="outbox"
                        iconColor="text-[#fa5f38]"
                        title="Vendor Payout: Apex Labs"
                        sub="Today, 10:24 AM • Batch #8821"
                        amount="-$12,400.00"
                        amountColor="text-[#fa5f38]"
                        status="Pending"
                        statusColor="text-yellow-500 bg-yellow-500/10"
                    />
                    <TransactionItem
                        icon="repeat"
                        iconColor="text-primary"
                        title="Subscription Renewal"
                        sub="Today, 09:15 AM • 42 Users"
                        amount="+$2,850.00"
                        amountColor="text-primary"
                        status="Settled"
                        statusColor="text-primary bg-primary/10"
                    />
                    <TransactionItem
                        icon="ads_click"
                        iconColor="text-purple-400"
                        title="Ad Credit Purchase"
                        sub="Yesterday, 04:40 PM • ID: 992-PX"
                        amount="+$500.00"
                        amountColor="text-white"
                        status="Settled"
                        statusColor="text-primary bg-primary/10"
                    />
                </div>
            </div>
        </div>
    );
}

const StatCard = ({ title, value, trend, sub, icon, color, trendColor, bg = 'bg-surface', border = 'border-white/5' }) => (
    <div className={`flex flex-col gap-2 rounded-lg p-5 ${bg} border ${border} shadow-xl`}>
        <div className="flex justify-between items-start">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</p>
            <span className={`material-symbols-outlined text-${color} text-sm`}>{icon}</span>
        </div>
        <p className="text-white tracking-tight text-2xl font-bold leading-tight">{value}</p>
        <div className="flex items-center gap-1">
            <span className={`text-xs font-bold ${trendColor || 'text-primary'}`}>{trend}</span>
            <span className="text-slate-400 text-[10px]">{sub}</span>
        </div>
    </div>
);

const LegendItem = ({ color, label }) => (
    <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${color}`}></span>
        <span className="text-[10px] text-slate-400">{label}</span>
    </div>
);

const FilterChip = ({ label, active }) => (
    <button className={`flex-none px-4 py-2 rounded-full text-xs font-medium transition-colors ${active ? 'bg-primary text-background-dark font-bold' : 'bg-surface text-white border border-white/5 hover:bg-white/5'}`}>
        {label}
    </button>
);

const TransactionItem = ({ icon, iconColor, title, sub, amount, amountColor, status, statusColor }) => (
    <div className="flex items-center justify-between p-4 bg-surface rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-3">
            <div className="size-10 rounded bg-background-dark flex items-center justify-center border border-white/5">
                <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
            </div>
            <div>
                <p className="text-sm font-bold text-white">{title}</p>
                <p className="text-[10px] text-slate-400">{sub}</p>
            </div>
        </div>
        <div className="text-right">
            <p className={`text-sm font-bold ${amountColor}`}>{amount}</p>
            <span className={`inline-block px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase ${statusColor}`}>{status}</span>
        </div>
    </div>
);
