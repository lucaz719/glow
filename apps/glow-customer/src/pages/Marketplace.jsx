import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Star, Filter, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import { MockDB } from '../services/MockDB';
import { useAppContext } from '../context/AppContext';

export default function Marketplace() {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [userCredits, setUserCredits] = useState(0);
    const [loading, setLoading] = useState(false);

    // Purchase Modal State
    const [selectedItem, setSelectedItem] = useState(null);
    const [purchaseQuantity, setPurchaseQuantity] = useState(100);
    const [isPurchasing, setIsPurchasing] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            const dbItems = await MockDB.getProducts();
            setItems(dbItems);
            const user = await MockDB.getCurrentUser();
            if (user) setUserCredits(user.credits);
        };
        loadData();
    }, []);

    const handleBuyClick = (item) => {
        setSelectedItem(item);
        setPurchaseQuantity(Math.min(100, item.remainingStock || 100));
    };

    const confirmPurchase = async () => {
        if (!selectedItem) return;
        setIsPurchasing(true);
        const user = await MockDB.getCurrentUser();

        if (!user) {
            alert("User not logged in!");
            setIsPurchasing(false);
            return;
        }

        const result = await MockDB.purchaseItem(user.id, selectedItem.id, purchaseQuantity);

        if (result.success) {
            // Refresh credits and items
            const updatedUser = await MockDB.getCurrentUser();
            const dbItems = await MockDB.getProducts();
            setUserCredits(updatedUser.credits);
            setItems(dbItems);
            setSelectedItem(null);

            // Show subtle success instead of alert (for now, simply alert)
            alert(result.message);
        } else {
            alert(result.message);
        }
        setIsPurchasing(false);
    };

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark font-sans text-gray-900 dark:text-gray-100 transition-colors">
            <PageHeader title="Glow Market" rightElement={
                <div className="bg-white dark:bg-gray-800 shadow-sm border border-[#F2D8B3]/30 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="text-primary text-sm">✨</span>
                    <p className="text-primary text-sm font-bold tracking-tight">{userCredits.toLocaleString()} Credits</p>
                </div>
            } />

            <div className="max-w-md mx-auto min-h-screen flex flex-col relative overflow-x-hidden">
                {/* Category Tabs */}
                <nav className="px-4 mt-2">
                    <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto no-scrollbar gap-6">
                        <button className="flex flex-col items-center justify-center border-b-[3px] border-primary pb-3 pt-2 shrink-0">
                            <p className="text-primary text-sm font-bold font-display">All Rewards</p>
                        </button>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="flex-1 p-4">
                    {/* Grid View of Items */}
                    <div className="grid grid-cols-2 gap-4">
                        {items.length === 0 ? (
                            <div className="col-span-2 text-center p-8 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                                <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">production_quantity_limits</span>
                                <p className="text-gray-500 font-bold text-sm">Marketplace is empty</p>
                                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">Waiting for vendors to restock</p>
                            </div>
                        ) : (
                            items.map((item) => (
                                <div key={item.id} className="flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="relative aspect-square w-full">
                                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url("${item.image}")` }}></div>
                                        {/* Optional badges can go here based on tags we might add later */}
                                    </div>
                                    <div className="p-3 flex flex-col gap-1">
                                        <h3 className="font-display font-bold text-plum dark:text-pink-100 text-sm leading-tight line-clamp-1">{item.name}</h3>
                                        <div className="flex items-center gap-1 mt-1 justify-between">
                                            <div className="flex items-center gap-1">
                                                <span className="text-primary font-bold text-sm">{item.price || 1000}</span>
                                                <span className="text-primary text-[10px] font-semibold uppercase">Credits</span>
                                            </div>
                                            {item.remainingStock !== undefined && (
                                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${item.remainingStock < 50 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                                                    {item.remainingStock > 0 ? `${item.remainingStock}ml Left` : 'Sold Out'}
                                                </span>
                                            )}
                                        </div>
                                        <button
                                            disabled={item.remainingStock === 0}
                                            onClick={() => handleBuyClick(item)}
                                            className={`mt-2 w-full py-1.5 rounded-lg text-xs font-bold transition-all ${item.remainingStock === 0
                                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-zinc-800'
                                                    : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                                                }`}
                                        >
                                            {item.remainingStock === 0 ? 'Out of Stock' : 'Redeem'}
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Promotion Section */}
                    <div className="mt-8 bg-primary/10 dark:bg-primary/20 rounded-xl p-6 relative overflow-hidden text-center md:text-left mb-8">
                        <div className="relative z-10">
                            <h4 className="font-display text-lg font-bold text-plum dark:text-pink-200">Glow More, Spend Less</h4>
                            <p className="text-sm text-plum/70 dark:text-pink-200/70 mt-1 max-w-[200px] mx-auto md:mx-0">Unlock exclusive member-only skin rituals with your points.</p>
                            <Link to="/earn" className="mt-4 inline-block bg-primary text-white font-bold py-2 px-6 rounded-full text-xs transition-transform active:scale-95 shadow-lg shadow-primary/20">
                                Earn More Credits
                            </Link>
                        </div>
                        <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-primary/20 text-9xl">auto_awesome</span>
                    </div>

                    {/* Purchase Modal */}
                    {selectedItem && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200">
                                <div className="text-center mb-6">
                                    <div className="size-20 bg-gray-100 dark:bg-zinc-800 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                                        <img src={selectedItem.image} alt={selectedItem.name} className="w-16 h-16 object-contain mix-blend-multiply" />
                                    </div>
                                    <h3 className="font-display font-bold text-xl dark:text-white leading-tight">{selectedItem.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{selectedItem.brand}</p>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-zinc-800">
                                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">Price</span>
                                        <span className="font-bold text-primary">{selectedItem.price || 1000} Credits</span>
                                    </div>
                                    <div className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-gray-100 dark:border-zinc-800">
                                        <div className="flex justify-between items-center mb-2">
                                            <label className="text-sm font-bold text-gray-500 dark:text-gray-400">Select Quantity (ml/g)</label>
                                            <span className="text-xs font-bold text-gray-400">{selectedItem.remainingStock} Available</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="range"
                                                min="10"
                                                max={selectedItem.remainingStock || 500}
                                                step="10"
                                                value={purchaseQuantity}
                                                onChange={(e) => setPurchaseQuantity(Number(e.target.value))}
                                                className="flex-1 accent-primary"
                                            />
                                            <div className="w-16 text-center font-bold dark:text-white bg-white dark:bg-zinc-900 py-1 rounded-md border border-gray-200 dark:border-zinc-700">
                                                {purchaseQuantity}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setSelectedItem(null)}
                                        className="flex-1 py-3 px-4 rounded-xl bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 font-bold active:scale-95 transition-transform"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmPurchase}
                                        disabled={isPurchasing}
                                        className="flex-1 py-3 px-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/30 active:scale-95 transition-transform disabled:opacity-70 disabled:active:scale-100"
                                    >
                                        {isPurchasing ? 'Processing...' : 'Confirm'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </main>

                {/* Navigation Bar */}
                <nav className="sticky bottom-0 w-full bg-white/90 dark:bg-[#2a1e2a]/90 backdrop-blur-md border-t border-rose-soft/30 px-6 py-3 flex justify-between items-center z-50">
                    <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                        <span className="material-symbols-outlined font-variation-normal">home</span>
                        <span className="text-[10px] font-bold tracking-tight">Home</span>
                    </button>
                    <button onClick={() => navigate('/wallet')} className="flex flex-col items-center gap-1 text-gray-400">
                        <span className="material-symbols-outlined font-variation-normal">account_balance_wallet</span>
                        <span className="text-[10px] font-bold tracking-tight">Wallet</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-primary scale-110">
                        <span className="material-symbols-outlined fill-1">local_mall</span>
                        <span className="text-[10px] font-bold tracking-tight">Shop</span>
                    </button>
                    <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-gray-400">
                        <span className="material-symbols-outlined font-variation-normal">person</span>
                        <span className="text-[10px] font-bold tracking-tight">Profile</span>
                    </button>
                </nav>
            </div>
        </div>
    );
}
