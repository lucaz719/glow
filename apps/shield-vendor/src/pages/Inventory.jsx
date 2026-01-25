import React, { useEffect, useState } from 'react';
import { getVendorTokens, mintToken } from '../services/firestoreService';

export default function Inventory() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        const tokens = await getVendorTokens();
        // Use real data if available, else standard fallback for demo
        setProducts(tokens.length > 0 ? tokens : [
            { id: 'MOCK-8821', name: 'Rose Radiance Elixir', brand: 'GlowLabs', batchId: 'B-2024-001', remainingStock: 154, status: 'Active', size: '30ml', pao: '12M', ingredients: 'Water, Sodium Hyaluronate, Rose Extract', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAM04ipZC8WjCOv8N1Pqv6eQ7W7s_f_NLzF8wathy-4yIIti3EVBPhBHBFTWvZMtVFZiwcukaR73xPG6cNWyZJNxwId1KCDYfXj9-b2BmVdSlVpp44CTszwELzF9y_rn4mAtYHYmHbkomJSix6TfGUyIft4WDjWzgQjNiQ8JBat83sG-4fGBSVR9ARelaed1tD-HUE2NaVPcqnk1Ke8nCqJWFqWq7Qd5VYDyD3OjqMR-QPm7jtMhkMmFZryPB4Fu8PyRvzBX3A6lxPb', description: 'Deep hydration for all skin types.' },
            { id: 'MOCK-8822', name: 'Vitamin C Complex', brand: 'GlowLabs', batchId: 'B-2024-002', remainingStock: 42, status: 'Low Stock', size: '50ml', pao: '6M', ingredients: 'Ascorbic Acid, Ferulic Acid', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtYYS9NQSJyjQ2iJlD6W1N8yzg6kd4jgRbUq7Aw7tNLhNZCklbyQYt3PQq7ACj8-hSCGlCvkR4P1UwUymRv7-WgHkFmWIRZ8w7HfqZC6P8FZtHwRdn-SAgQsj87TaXTjzf3ay1YR0_r2DERT5CoMnAWc_RKcNVjfF1qKRLs8ThiHsWO-0hCDFiUkfikTXKm6DNXdM95Tu2E69aiY6b7w4uYx4d45P5QuLNEpzbO-1T0nOa5zW8yG6CzPQFp5e8a_fdwNvD6HdVqVYV', description: 'Brightening antioxidant serum.' },
            { id: 'MOCK-8823', name: 'Crème de la Mer', brand: 'GlowLabs', batchId: 'B-2024-003', remainingStock: 0, status: 'Out of Stock', size: '15ml', pao: '18M', ingredients: 'Squalane, Rosehip Oil, Sea Kelp', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAodga8AMWsTtSG9lYsLIoONbb2BsT9t6u_g2-3ooHKuwnZupSa1aHtPqRRFzRnXY4KlNbFDIbGxHTndyWlbaP4kIDiCSQf0siKHuy_BEfVsBQeKiXzjTvImnjG1cgPbTzrl3gW-Rsl-wtO-49_Ukf80BSlrjlIXOt1A2oHRbMJIe669gWZL8OZN5kDn-WQ-5Qm9n1picBs23LBedH8kVwK8kZeGfrtcFZOrDDL16oTtQgIwkqXiHuM1dqjsZX7lFfXUpA3fOvGOsRm', description: 'Legendary restorative treatment.' },
        ]);
        setLoading(false);
    };

    const handleMint = async () => {
        const name = prompt("Product Name:");
        if (!name) return;
        const result = await mintToken({ name, batchId: 'B-NEW', initialStock: 100, brand: 'GlowLabs' });
        if (result.success) loadProducts();
    };

    return (
        <div className="min-h-screen bg-background-dark text-white p-8 ml-64 transition-all overflow-x-hidden">
            {/* Header Area */}
            <div className="flex justify-between items-center mb-12">
                <div>
                    <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-1">Marketplace Assets</p>
                    <h1 className="font-display text-4xl font-bold tracking-tight">Product Console</h1>
                </div>
                <button
                    onClick={handleMint}
                    className="group relative flex items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-white transition-all hover:scale-[1.02] shadow-lg shadow-primary/25"
                >
                    <span className="relative z-10 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">add_circle</span>
                        Mint New Asset
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-6 mb-12">
                <StatCard label="Total Units" value="1,240" icon="inventory_2" />
                <StatCard label="Live Vouchers" value="24" icon="confirmation_number" />
                <StatCard label="Auth Requests" value="156" icon="verified_user" />
                <StatCard label="Low Stock" value="3" icon="warning" color="text-gold" />
            </div>

            {/* Grid Container */}
            {loading ? (
                <div className="p-20 text-center flex flex-col items-center">
                    <div className="w-12 h-1 bg-primary/20 rounded-full overflow-hidden mb-6">
                        <div className="w-1/2 h-full bg-primary animate-ping"></div>
                    </div>
                    <p className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold">Accessing Secure Ledger</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((p) => (
                        <div
                            key={p.id}
                            onClick={() => setSelectedProduct(p)}
                            className="bg-zinc-900/50 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:shadow-primary/5"
                        >
                            <div className="aspect-square relative flex items-center justify-center p-8 bg-[#fdfcfb] dark:bg-zinc-950 overflow-hidden">
                                <img src={p.image} alt={p.name} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-4 right-4 glass-card px-2 py-1 rounded-full text-[9px] font-bold text-primary uppercase tracking-tighter">
                                    {p.status}
                                </div>
                                <div className="absolute bottom-4 left-4 right-4 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${p.remainingStock < 50 ? 'bg-gold' : 'bg-primary'}`}
                                        style={{ width: `${Math.min(100, (p.remainingStock / 200) * 100)}%` }}
                                    />
                                </div>
                            </div>
                            <div className="p-5">
                                <p className="text-primary font-bold text-[10px] uppercase tracking-widest mb-1">{p.brand}</p>
                                <h3 className="font-display text-lg font-bold text-white mb-2 truncate">{p.name}</h3>
                                <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">
                                    <span>{p.size}</span>
                                    <span>Stock: {p.remainingStock}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Product Side Drawer (Blueprint) */}
            {selectedProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-end bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}>
                    <div
                        className="w-[500px] h-full bg-background-dark border-l border-white/10 p-10 flex flex-col shadow-2xl animate-in slide-in-from-right duration-500"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Drawer Header */}
                        <div className="mb-12 flex justify-between items-start">
                            <div>
                                <p className="text-primary font-bold text-[10px] uppercase tracking-[0.4em] mb-4">Product Blueprint</p>
                                <h2 className="font-display text-3xl font-bold leading-tight">{selectedProduct.name}</h2>
                            </div>
                            <button onClick={() => setSelectedProduct(null)} className="text-zinc-500 hover:text-white">
                                <span className="material-symbols-outlined text-3xl">close</span>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto pr-4 space-y-10 scrollbar-hide">
                            <div className="aspect-square rounded-2xl bg-zinc-950 p-10 border border-white/5">
                                <img src={selectedProduct.image} className="w-full h-full object-contain" alt="Hero" />
                            </div>

                            <section>
                                <h4 className="text-[10px] uppercase font-bold text-zinc-500 mb-6 tracking-widest flex items-center gap-2">
                                    <span className="w-10 h-px bg-zinc-800" /> Essential Specs
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <DrawerStat label="Volume" value={selectedProduct.size} />
                                    <DrawerStat label="PAO" value={selectedProduct.pao} />
                                    <DrawerStat label="Batch" value={selectedProduct.batchId} />
                                    <DrawerStat label="Auth ID" value={selectedProduct.id.substring(0, 8)} />
                                </div>
                            </section>

                            <section>
                                <h4 className="text-[10px] uppercase font-bold text-zinc-500 mb-6 tracking-widest flex items-center gap-2">
                                    <span className="w-10 h-px bg-zinc-800" /> Active Ingredients
                                </h4>
                                <div className="p-6 glass-card rounded-2xl text-sm italic text-zinc-400 leading-relaxed">
                                    {selectedProduct.ingredients}
                                </div>
                            </section>

                            <section>
                                <h4 className="text-[10px] uppercase font-bold text-zinc-500 mb-6 tracking-widest flex items-center gap-2">
                                    <span className="w-10 h-px bg-zinc-800" /> Inventory Health
                                </h4>
                                <div className="p-6 rounded-2xl border border-white/5 bg-zinc-900/30">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-xs font-bold text-zinc-500">Stock Availability</span>
                                        <span className="text-xs font-bold text-white">{selectedProduct.remainingStock} Units</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: '65%' }} />
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Footer Actions */}
                        <div className="pt-10 flex gap-4">
                            <button className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all text-sm uppercase tracking-widest">Edit Details</button>
                            <button className="flex-1 py-4 bg-primary text-white rounded-xl font-bold transition-all text-sm uppercase tracking-widest shadow-lg shadow-primary/20">Manage Stock</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const StatCard = ({ label, value, icon, color = "text-white" }) => (
    <div className="p-6 rounded-2xl glass-card relative overflow-hidden group">
        <div className="flex flex-col gap-1 relative z-10">
            <span className="material-symbols-outlined text-primary mb-2 opacity-60 group-hover:opacity-100 transition-opacity">{icon}</span>
            <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">{label}</p>
            <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
        </div>
    </div>
);

const DrawerStat = ({ label, value }) => (
    <div className="p-4 rounded-xl border border-white/5 bg-zinc-900/50">
        <p className="text-[10px] uppercase font-bold text-zinc-600 mb-1 tracking-tighter">{label}</p>
        <p className="text-sm font-bold text-white">{value}</p>
    </div>
);
