import React, { useEffect, useState } from 'react';
import { MockDB } from '../services/MockDB'; // UPDATED: Use MockDB

export default function Inventory() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    // Modal Form State
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        price: '1000',
        remainingStock: '100',
        image: ''
    });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        // UPDATED: Get from MockDB
        const dbProducts = await MockDB.getProducts();
        setProducts(dbProducts.length > 0 ? dbProducts : []);
        setLoading(false);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleOpenMint = () => {
        setEditingProduct(null);
        setFormData({ name: '', brand: '', price: '1000', remainingStock: '100', image: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name || '',
            brand: product.brand || '',
            price: product.price?.toString() || '1000',
            remainingStock: product.remainingStock?.toString() || '100',
            image: product.image || ''
        });
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();

        const payload = {
            name: formData.name,
            brand: formData.brand,
            price: parseInt(formData.price) || 1000,
            remainingStock: parseInt(formData.remainingStock) || 100,
            image: formData.image || `https://ui-avatars.com/api/?name=${formData.name}&background=random&size=200`
        };

        let result;
        if (editingProduct) {
            result = await MockDB.updateProduct(editingProduct.id, payload);
            if (result.success && selectedProduct?.id === editingProduct.id) {
                setSelectedProduct({ ...selectedProduct, ...payload });
            }
        } else {
            payload.batchId = `B-${Date.now().toString().slice(-4)}`;
            result = await MockDB.mintProduct(payload);
        }

        if (result.success) {
            setIsModalOpen(false);
            loadProducts();
        } else {
            alert(result.message);
        }
    };

    const handleDelete = async () => {
        if (!selectedProduct) return;
        if (confirm(`Are you sure you want to permanently delete ${selectedProduct.name}?`)) {
            const result = await MockDB.deleteProduct(selectedProduct.id);
            if (result.success) {
                setSelectedProduct(null);
                loadProducts();
            } else {
                alert(result.message);
            }
        }
    };

    return (
        <div className="bg-background-dark text-white p-4 md:p-8 transition-all">
            {/* Header Area */}
            <div className="flex justify-between items-center mb-12">
                <div>
                    <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-1">Marketplace Assets</p>
                    <h1 className="font-display text-4xl font-bold tracking-tight">Product Console</h1>
                </div>
                <button
                    onClick={handleOpenMint}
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
                            <button
                                onClick={() => handleOpenEdit(selectedProduct)}
                                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all text-sm uppercase tracking-widest text-primary"
                            >
                                Edit Details
                            </button>
                            <button
                                onClick={handleDelete}
                                className="flex-1 py-4 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl font-bold transition-all text-sm uppercase tracking-widest"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit/Mint Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <form onSubmit={handleSave} className="bg-zinc-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-display font-bold text-white mb-6">
                            {editingProduct ? 'Edit Product' : 'Mint New Asset'}
                        </h2>

                        <div className="space-y-4">
                            {/* Image Upload Area */}
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Product Image</label>
                                <div className="border-2 border-dashed border-white/10 rounded-xl p-4 text-center hover:border-primary/50 transition-colors relative cursor-pointer">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {formData.image ? (
                                        <div className="h-32 w-full flex items-center justify-center bg-zinc-950 rounded-lg overflow-hidden">
                                            <img src={formData.image} alt="Preview" className="h-full object-contain" />
                                        </div>
                                    ) : (
                                        <div className="py-8">
                                            <span className="material-symbols-outlined text-zinc-500 text-4xl mb-2">add_photo_alternate</span>
                                            <p className="text-sm text-zinc-400">Click to upload image</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Product Name</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="e.g. Glowing Serum"
                                />
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Brand</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.brand}
                                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="e.g. GlowLabs"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Price (Credits)</label>
                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Stock Level</label>
                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={formData.remainingStock}
                                        onChange={(e) => setFormData({ ...formData, remainingStock: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 rounded-xl text-white font-bold text-sm tracking-wide"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 py-3 px-4 bg-primary hover:bg-primary-dark rounded-xl text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/20"
                            >
                                {editingProduct ? 'Save Changes' : 'Mint Asset'}
                            </button>
                        </div>
                    </form>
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
