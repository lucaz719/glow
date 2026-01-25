import React from 'react';

export default function Vouchers() {
    return (
        <div className="flex-1 p-8 bg-background-dark min-h-screen text-white ml-64 overflow-x-hidden">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <p className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Rewards Engine</p>
                    <h1 className="font-display text-4xl font-bold tracking-tight">Voucher Management</h1>
                </div>
                <button className="group relative flex items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-white transition-all hover:scale-[1.02] shadow-lg shadow-primary/25">
                    <span className="relative z-10 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">add_card</span>
                        Generate Voucher
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
            </header>

            <div className="glass-card border-white/5 rounded-[2rem] p-8 shadow-2xl">
                <div className="flex gap-4 mb-8">
                    <div className="flex-1 relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-primary transition-colors">search</span>
                        <input
                            type="text"
                            placeholder="Search by code or campaign..."
                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:border-primary/50 outline-none transition-all font-medium placeholder:text-zinc-700"
                        />
                    </div>
                    <button className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest text-zinc-400">
                        <span className="material-symbols-outlined text-lg">filter_list</span> Filter
                    </button>
                </div>

                <div className="bg-zinc-950/50 rounded-2xl border border-white/5 overflow-hidden">
                    {/* Desktop Table View */}
                    <table className="hidden md:table w-full text-left">
                        <thead>
                            <tr className="bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500">
                                <th className="px-8 py-5">Voucher Code</th>
                                <th className="px-8 py-5">Value</th>
                                <th className="px-8 py-5">Redemptions</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5">Expiry</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-white/5">
                            <tr className="hover:bg-primary/5 transition-all group cursor-pointer">
                                <td className="px-8 py-8 font-mono text-primary font-bold tracking-tighter uppercase">GLOW-PLATINUM-2026</td>
                                <td className="px-8 py-8">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-gold fill-1">generating_tokens</span>
                                        <span className="font-display font-bold text-lg">5,000 Credits</span>
                                    </div>
                                </td>
                                <td className="px-8 py-8">
                                    <div className="w-32 h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-2">
                                        <div className="h-full bg-primary" style={{ width: '12%' }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">12 / 100 USED</span>
                                </td>
                                <td className="px-8 py-8">
                                    <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-500/20 shadow-sm">Active</span>
                                </td>
                                <td className="px-8 py-8 text-zinc-500 font-bold">Jan 31, 2026</td>
                            </tr>
                        </tbody>
                    </table>

                    {/* Mobile Card View */}
                    <div className="md:hidden flex flex-col divide-y divide-white/5">
                        <VoucherCard
                            code="GLOW-PLATINUM-2026"
                            value="5,000 Credits"
                            used={12}
                            total={100}
                            expiry="Jan 31, 2026"
                            status="Active"
                        />
                        <VoucherCard
                            code="SUMMER-SALE-20"
                            value="20% OFF"
                            used={45}
                            total={50}
                            expiry="Feb 28, 2026"
                            status="Active"
                        />
                    </div>

                    <div className="p-8 md:p-24 flex flex-col items-center justify-center text-zinc-700">
                        <span className="material-symbols-outlined text-4xl md:text-6xl mb-4 opacity-20">confirmation_number</span>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Secure ledger synced</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const VoucherCard = ({ code, value, used, total, expiry, status }) => (
    <div className="p-6 bg-zinc-900/40 space-y-4">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-mono text-primary font-bold tracking-tighter uppercase text-lg">{code}</p>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Expires: {expiry}</span>
            </div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-500/20 shadow-sm">{status}</span>
        </div>

        <div className="flex items-center gap-2 py-2">
            <span className="material-symbols-outlined text-gold fill-1">generating_tokens</span>
            <span className="font-display font-bold text-xl">{value}</span>
        </div>

        <div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-primary" style={{ width: `${(used / total) * 100}%` }} />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <span>Used: {used}/{total}</span>
                <span>{(used / total) * 100}%</span>
            </div>
        </div>
    </div>
);

