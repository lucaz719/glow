import React from 'react';

export default function Dashboard() {
    return (
        <div className="p-4 md:p-8 space-y-6 pb-24 max-w-7xl mx-auto">
            {/* Real-time Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Total Users"
                    value="1.2M"
                    trend="+12.4%"
                    trendUp={true}
                    icon="groups"
                    color="primary"
                    progress={75}
                />
                <MetricCard
                    title="Verified"
                    value="450k"
                    trend="98.2% Accuracy"
                    trendIcon="check_circle"
                    trendColor="text-slate-400"
                    icon="verified"
                    color="primary"
                    segmented={true}
                />
                <MetricCard
                    title="Credits"
                    value="8.5M"
                    trend="High Flow"
                    trendIcon="bolt"
                    trendColor="text-accent-orange"
                    icon="toll"
                    color="accent-orange"
                    progress={50}
                />
                <MetricCard
                    title="Revenue"
                    value="$4.2M"
                    trend="$120k Today"
                    trendIcon="add"
                    trendColor="text-primary"
                    icon="payments"
                    color="primary"
                    gradient={true}
                />
            </div>

            {/* Global Distribution Heatmap */}
            <section className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-lg font-bold tracking-tight text-white">Global Distribution</h3>
                        <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg">
                            <div className="w-2 h-2 rounded-full bg-primary animate-ping"></div>
                            <span className="text-[10px] uppercase font-bold tracking-tighter text-white">Real-time Scans</span>
                        </div>
                    </div>
                    <div className="relative w-full aspect-[16/9] bg-card-dark rounded-xl overflow-hidden border border-white/5 group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2a3038_0%,_#1a1d23_100%)] opacity-50"></div>
                        <div className="absolute inset-0 flex items-center justify-center p-4">
                            <div className="w-full h-full bg-center bg-no-repeat bg-contain opacity-60" style={{ backgroundImage: 'url("https://placeholder.pics/svg/300")' }}></div>
                        </div>

                        {/* Floating Map Overlays */}
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                            <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                                <p className="text-[10px] text-slate-400 font-bold uppercase">Peak Node</p>
                                <p className="text-sm font-bold text-white">Singapore SE-1</p>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-lg border border-white/10 flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                                <span className="text-[8px] font-bold uppercase text-white">Active</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-accent-orange"></div>
                                <span className="text-[8px] font-bold uppercase text-white">Peak Load</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* System Health Widgets */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold tracking-tight text-white px-1">System Health Status</h3>
                    <div className="flex flex-col gap-3">
                        <HealthWidget title="Auth Nodes" icon="dns" value="99.9%" status="OPTIMAL" sub="Uptime 30d" />
                        <HealthWidget title="Storage Sync" icon="database" value="Active" status="SYNCED" sub="Latency: 12ms" />
                        <HealthWidget title="Fraud Detection" icon="error" value="Alert" status="REVIEW" sub="2 Failed Handshakes" color="accent-orange" />
                    </div>
                </div>
            </section>

            {/* Live Activity Ticker */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 flex items-center gap-3 overflow-hidden">
                <span className="material-symbols-outlined text-primary text-sm animate-pulse">broadcast_on_personal</span>
                <div className="flex-1 whitespace-nowrap overflow-hidden">
                    <p className="text-xs font-medium text-primary inline-block">
                        [Live Event] User <span className="font-bold">#49221</span> verified "Glow-Serum V2" in Berlin, Germany...
                    </p>
                </div>
            </div>
        </div>
    );
}

const MetricCard = ({ title, value, trend, trendUp, trendIcon, trendColor, icon, color, progress, segmented, gradient }) => (
    <div className={`bg-card-dark rounded-xl p-5 border border-white/5 ${color === 'primary' ? 'glow-teal' : ''}`}>
        <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-medium text-slate-400">{title}</p>
            <span className={`material-symbols-outlined text-${color} text-sm`}>{icon}</span>
        </div>
        <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
        <div className="flex items-center gap-1 mt-1">
            <span className={`material-symbols-outlined text-xs ${trendColor || (trendUp ? 'text-emerald-400' : 'text-red-400')}`}>
                {trendIcon || 'trending_up'}
            </span>
            <p className={`text-xs font-bold ${trendColor || (trendUp ? 'text-emerald-400' : 'text-red-400')}`}>{trend}</p>
        </div>

        {progress && (
            <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full bg-${color} rounded-full`} style={{ width: `${progress}%` }}></div>
            </div>
        )}

        {segmented && (
            <div className="mt-3 flex gap-0.5 h-1">
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-primary rounded-full"></div>
                <div className="flex-1 bg-white/10 rounded-full"></div>
            </div>
        )}

        {gradient && (
            <div className="mt-3 h-1 w-full bg-gradient-to-r from-primary to-accent-orange rounded-full"></div>
        )}
    </div>
);

const HealthWidget = ({ title, icon, value, status, sub, color = 'primary' }) => (
    <div className={`bg-card-dark rounded-xl p-4 border border-white/5 ${color !== 'primary' ? 'border-accent-orange/20' : ''}`}>
        <div className="flex items-center gap-2 mb-3">
            <span className={`material-symbols-outlined text-${color} text-xl`}>{icon}</span>
            <p className="text-xs font-bold uppercase tracking-wider text-white">{title}</p>
        </div>
        <div className="flex items-baseline gap-2">
            <p className="text-xl font-bold text-white">{value}</p>
            <span className={`text-[10px] text-${color} font-bold`}>{status}</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-2">{sub}</p>
    </div>
);
