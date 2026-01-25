import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataProvider from '../services/data';

// Helper to format raw data for UI
const processPantryItem = (item) => {
    // Calculate expiry status (Mock logic for demo)
    const isExpired = item.status === 'Expired';
    const isWarning = item.status === 'Warning';

    return {
        ...item,
        expiryStatus: item.status || (isExpired ? 'Expired' : 'Fresh'),
        timeRemaining: isExpired ? 'Discard' : (isWarning ? '14 days' : '9mo left'),
        statusColor: isExpired ? 'text-red-600' : (isWarning ? 'text-amber-500' : 'text-green-600'),
        barColor: isExpired ? 'bg-red-500' : (isWarning ? 'bg-amber-400' : 'bg-green-500'),
        expired: isExpired,
        // Ensure currency formatting
        price: typeof item.price === 'number' ? `$${item.price}` : item.price
    };
};

export default function Pantry() {
    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPantry = async () => {
            try {
                // Hardcoded user ID for demo
                const items = await DataProvider.getPantryItems('user_1');
                const processed = items.map(processPantryItem);
                setProducts(processed);
            } catch (err) {
                console.error("Failed to load pantry:", err);
            } finally {
                setLoading(false);
            }
        };
        loadPantry();
    }, []);

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 glass-header px-4 py-4">
                <div className="flex items-center justify-between mx-auto">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-primary text-2xl">shield_moon</span>
                        <h1 className="font-display text-xl font-bold tracking-tight">Glow-Shield</h1>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto">
                {/* Dashboard Stats */}
                <div className="px-4 py-6">
                    <h2 className="font-display text-2xl font-bold mb-4">My Skincare Pantry</h2>
                    <div className="flex gap-4">
                        <div className="flex-1 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-primary/5 shadow-sm">
                            <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Products</p>
                            <p className="font-display text-3xl font-bold text-primary">{products.length}</p>
                        </div>
                        <div className="flex-1 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-primary/5 shadow-sm">
                            <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Total Value</p>
                            <p className="font-display text-3xl font-bold text-primary">$1,240</p>
                        </div>
                    </div>
                </div>

                {/* Filter Chips */}
                <div className="flex gap-2 px-4 mb-6 overflow-x-auto pb-2 no-scrollbar">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium whitespace-nowrap">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                        All Items
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-sm font-medium whitespace-nowrap">
                        Brand
                        <span className="material-symbols-outlined text-lg">expand_more</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-sm font-medium whitespace-nowrap">
                        Category
                        <span className="material-symbols-outlined text-lg">expand_more</span>
                    </button>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center py-10">
                        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4 px-4">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                onClick={() => setSelectedProduct(product)}
                                className={`flex flex-col bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-zinc-800 active:scale-95 transition-transform cursor-pointer ${product.expired ? 'opacity-80' : ''}`}
                            >
                                <div className="relative aspect-square w-full bg-[#f3f4f6] flex items-center justify-center p-4">
                                    <div className={`w-full h-full bg-center bg-no-repeat bg-contain rounded-lg ${product.expired ? 'grayscale' : ''}`} style={{ backgroundImage: `url("${product.image}")` }}></div>
                                    {product.tag && (
                                        <span className="absolute top-2 right-2 bg-white/80 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-tighter shadow-sm">{product.tag}</span>
                                    )}
                                    {product.expired && (
                                        <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
                                            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-sm">Expired</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-3 flex flex-col flex-1">
                                    <p className="font-display text-sm font-bold text-slate-800 dark:text-white truncate">{product.brand}</p>
                                    <p className="text-xs text-slate-500 truncate mb-3">{product.name}</p>
                                    <div className="mt-auto">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className={`text-[10px] font-bold uppercase ${product.statusColor}`}>{product.expiryStatus}</span>
                                            <span className="text-[10px] text-slate-400">{product.timeRemaining}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${product.barColor}`} style={{ width: `${product.fillLevel}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Product Detail Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="w-full sm:max-w-md bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
                        <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-6 sm:hidden" />

                        <div className="flex items-start justify-between mb-6">
                            <h2 className="font-display text-2xl font-bold dark:text-white">Product Details</h2>
                            <button onClick={() => setSelectedProduct(null)} className="p-2 bg-slate-100 dark:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="flex gap-6 mb-8">
                            <div className="w-1/3 aspect-square bg-[#f3f4f6] rounded-xl flex items-center justify-center p-2">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                            </div>
                            <div className="flex-1 space-y-2">
                                <p className="text-sm font-bold text-primary uppercase tracking-wider">{selectedProduct.brand}</p>
                                <h3 className="font-display text-xl font-bold dark:text-white leading-tight">{selectedProduct.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-zinc-400">Opened: {selectedProduct.opened || 'Oct 2025'}</p>
                            </div>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">Usage Tracker</label>
                                    <span className="text-xs font-bold text-primary">{selectedProduct.fillLevel}% Remaining</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    defaultValue={selectedProduct.fillLevel}
                                    className="w-full h-2 bg-slate-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 dark:bg-zinc-800/50 rounded-xl border border-slate-100 dark:border-zinc-800">
                                    <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-zinc-400">
                                        <span className="material-symbols-outlined text-lg">hourglass_bottom</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">PAO</span>
                                    </div>
                                    <p className="font-display text-lg font-bold dark:text-white">{selectedProduct.pao || '12M'}</p>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-zinc-800/50 rounded-xl border border-slate-100 dark:border-zinc-800">
                                    <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-zinc-400">
                                        <span className="material-symbols-outlined text-lg">attach_money</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Price Paid</span>
                                    </div>
                                    <p className="font-display text-lg font-bold dark:text-white">{selectedProduct.price || '$0'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-900 dark:text-white transition-colors flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-lg">edit</span> Edit
                            </button>
                            <button className="flex-1 py-3 px-4 rounded-xl font-medium bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-lg">history</span> Log Use
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* FAB (Add Product) */}
            <button onClick={() => navigate('/scan')} className="fixed right-6 bottom-24 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center transition-transform active:scale-95 z-40 hover:scale-105">
                <span className="material-symbols-outlined text-3xl">add</span>
            </button>

            {/* Bottom Tab Bar */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800 px-6 py-3 flex justify-between items-center z-50 h-20">
                <button onClick={() => navigate('/pantry')} className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined font-variation-fill">inventory_2</span>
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
                <button onClick={() => navigate('/scheduler')} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">calendar_month</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Routine</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Settings</span>
                </button>
            </nav>
        </div>
    );
}
