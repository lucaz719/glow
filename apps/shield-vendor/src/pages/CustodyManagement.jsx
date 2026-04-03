import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';

const CustodyManagement = ({ vendor }) => {
    const [custodyItems, setCustodyItems] = useState([]);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [usageAmount, setUsageAmount] = useState('5');

    const loadData = async () => {
        if (!vendor) return;
        setLoading(true);
        try {
            const db = await MockDB.getDB();

            // 1. Get Pending Handoff Requests
            const requests = await MockDB.getPendingRequests(vendor.id);
            setPendingRequests(requests);

            // 2. Get products in our custody
            const vendorsItems = [];
            Object.values(db.users || {}).forEach(user => {
                (user.pantry || []).forEach(item => {
                    if (item.custodyStatus === 'Salon' && item.custodianId === vendor.id) {
                        vendorsItems.push({
                            ...item,
                            ownerName: user.name,
                            ownerId: user.id
                        });
                    }
                });
            });
            setCustodyItems(vendorsItems);
        } catch (err) {
            console.error("Load Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        window.addEventListener('storage', loadData);
        return () => window.removeEventListener('storage', loadData);
    }, [vendor?.id]);

    const handleAction = async (requestId, action) => {
        setLoading(true);
        await MockDB.handleCustodyRequest(requestId, action);
        await loadData();
    };

    const handleLogUsage = async (item) => {
        if (!usageAmount || isNaN(usageAmount) || Number(usageAmount) <= 0) return;

        const result = await MockDB.logVendorUsage(vendor.id, item.ownerId, item.id, usageAmount);
        if (result.success) {
            alert('Usage logged successfully!');
            loadData();
        } else {
            alert(result.message);
        }
    };

    return (
        <div className="bg-zinc-50 dark:bg-zinc-950 p-4 md:p-8">
            <header className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <span className="material-symbols-outlined text-primary">verified_user</span>
                    <p className="text-[10px] uppercase font-black text-primary tracking-[0.3em]">Authorized Salon Node</p>
                </div>
                <h1 className="text-4xl font-display font-bold text-zinc-900 dark:text-white uppercase tracking-tight">Custody HQ</h1>
                <p className="text-zinc-500 text-sm font-medium tracking-wide">Managing products for <span className="text-zinc-900 dark:text-zinc-100 font-bold">{vendor?.name}</span></p>
            </header>

            {/* Pending Requests Section */}
            {pendingRequests.length > 0 && (
                <section className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
                    <div className="flex items-center gap-2 mb-6">
                        <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">Handoff Requests Pending</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pendingRequests.map(req => (
                            <div key={req.id} className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border border-red-500/20 shadow-2xl shadow-red-500/5 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <span className="material-symbols-outlined text-4xl">hail</span>
                                </div>
                                <div className="mb-4">
                                    <p className="text-primary font-black text-[10px] uppercase tracking-widest mb-1">{req.customerName}</p>
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{req.itemName}</h3>
                                    <p className="text-xs text-zinc-500">Requested {new Date(req.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleAction(req.id, 'APPROVE')}
                                        className="flex-1 bg-primary text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => handleAction(req.id, 'REJECT')}
                                        className="px-6 border border-zinc-200 dark:border-zinc-800 text-zinc-500 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
                                    >
                                        Deny
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Active Inventory Section */}
            <section>
                <div className="flex items-center gap-2 mb-6">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">Active Product Custody</h2>
                </div>

                {loading && custodyItems.length === 0 ? (
                    <div className="flex justify-center py-20">
                        <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
                    </div>
                ) : custodyItems.length === 0 ? (
                    <div className="glass-card p-20 text-center rounded-[3rem] border-zinc-200 dark:border-white/5">
                        <div className="size-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="material-symbols-outlined text-3xl text-zinc-400">inventory_2</span>
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Shelf is Empty</h3>
                        <p className="text-zinc-500 text-sm max-w-xs mx-auto leading-relaxed">Accept customer handoff requests to begin managing their premium skincare assets.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {custodyItems.map(item => {
                            const percentRemaining = item.initialQuantity ? Math.round((item.totalQuantity / item.initialQuantity) * 100) : 100;
                            const isExpiringSoon = percentRemaining <= 20;

                            return (
                                <div key={item.id} className="glass-card p-6 rounded-[2.5rem] border-white/5 hover:border-primary/20 transition-all group">
                                    <div className="flex gap-5 mb-8">
                                        <div className="size-20 bg-zinc-100 dark:bg-zinc-800 rounded-[1.5rem] flex items-center justify-center p-3 relative shadow-inner">
                                            <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain filter drop-shadow-lg" />
                                            {isExpiringSoon && (
                                                <div className="absolute -top-2 -right-2 size-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-900 shadow-lg">
                                                    <span className="material-symbols-outlined text-[14px] text-white">warning</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0 py-1">
                                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] mb-1">{item.brand}</p>
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white truncate mb-1">{item.name}</h3>
                                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest truncate">Owner: {item.ownerName}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-5 mb-8">
                                        <div className="flex justify-between items-end">
                                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Asset Volume</p>
                                            <p className="text-2xl font-black text-primary tracking-tighter">{item.totalQuantity}<span className="text-xs ml-1 text-zinc-500">{item.unit || 'ml'}</span></p>
                                        </div>
                                        <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full bg-gradient-to-r from-primary to-rose-400 transition-all duration-1000`}
                                                style={{ width: `${(item.totalQuantity / item.initialQuantity) * 100}%` }}
                                            />
                                        </div>
                                        <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/30 p-4 rounded-2xl">
                                            <div className="text-center flex-1 border-r border-zinc-200 dark:border-white/5">
                                                <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Status</p>
                                                <p className={`text-[10px] font-black uppercase ${isExpiringSoon ? 'text-red-500' : 'text-emerald-500'}`}>
                                                    {isExpiringSoon ? 'Critical Level' : 'Healthy Level'}
                                                </p>
                                            </div>
                                            <div className="text-center flex-1">
                                                <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mb-1">Volume</p>
                                                <p className={`text-[10px] font-black uppercase ${isExpiringSoon ? 'text-red-500' : 'text-zinc-900 dark:text-white'}`}>
                                                    {percentRemaining}% Empty
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-zinc-100 dark:border-white/5">
                                        <div className="flex gap-3">
                                            <div className="flex-1 relative">
                                                <input
                                                    type="number"
                                                    value={usageAmount}
                                                    onChange={(e) => setUsageAmount(e.target.value)}
                                                    className="w-full bg-zinc-100 dark:bg-zinc-800/50 border-none rounded-2xl py-4 px-5 text-sm font-black outline-none focus:ring-2 ring-primary/40 text-zinc-900 dark:text-white"
                                                    placeholder="Amt..."
                                                />
                                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-zinc-400">{item.unit || 'ml'}</span>
                                            </div>
                                            <button
                                                onClick={() => handleLogUsage(item)}
                                                className="bg-primary text-white font-black text-[10px] px-8 rounded-2xl active:scale-95 transition-all shadow-xl shadow-primary/20 uppercase tracking-[0.2em]"
                                            >
                                                Log Usage
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default CustodyManagement;
