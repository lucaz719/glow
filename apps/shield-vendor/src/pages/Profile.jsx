import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';

export default function Profile({ vendor, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: vendor?.name || '',
        location: vendor?.location || '',
        area: vendor?.area || '',
        image: vendor?.image || '',
        seats: vendor?.seats || 1
    });
    const [services, setServices] = useState([]);
    const [isAddingService, setIsAddingService] = useState(false);
    const [newService, setNewService] = useState({ name: '', price: '', duration: '' });

    useEffect(() => {
        const loadServices = async () => {
            const data = await MockDB.getVendorServices(vendor.id);
            setServices(data);
        };
        loadServices();
    }, [vendor.id]);

    if (!vendor) return null;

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

    const handleSave = async (e) => {
        e.preventDefault();
        const result = await MockDB.updateVendorProfile(vendor.id, {
            name: formData.name,
            location: formData.location,
            area: formData.area,
            image: formData.image,
            seats: formData.seats
        });

        if (result.success) {
            if (onUpdate) onUpdate(result.vendor);
            setIsEditing(false);
        } else {
            alert(result.message);
        }
    };

    const handleAddService = async (e) => {
        e.preventDefault();
        const res = await MockDB.addVendorService(vendor.id, newService);
        if (res.success) {
            setServices([...services, res.service]);
            setNewService({ name: '', price: '', duration: '' });
            setIsAddingService(false);
        }
    };

    const handleDeleteService = async (id) => {
        const res = await MockDB.deleteVendorService(vendor.id, id);
        if (res.success) {
            setServices(services.filter(s => s.id !== id));
        }
    };

    return (
        <div className="pb-24 md:pb-0 font-sans text-slate-900 dark:text-white transition-all duration-300 bg-background-light dark:bg-background-dark">
            <main className="p-4 md:p-8 max-w-4xl mx-auto">
                <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">Business Profile</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Manage your official vendor details and integration settings.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>

                    <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-3xl bg-zinc-100 dark:bg-zinc-800 border-2 border-primary/20 flex items-center justify-center shadow-inner overflow-hidden">
                                {vendor.image ? (
                                    <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="material-symbols-outlined text-6xl text-primary opacity-80">storefront</span>
                                )}
                            </div>
                        </div>

                        <div className="flex-1 space-y-6 w-full">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-400">{vendor.name}</h2>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">{vendor.type || 'Salon'}</span>
                                        <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest">Verified Partner</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        setFormData({
                                            name: vendor.name,
                                            location: vendor.location || '',
                                            area: vendor.area || '',
                                            image: vendor.image || '',
                                            seats: vendor.seats || 1
                                        });
                                        setIsEditing(true);
                                    }}
                                    className="px-4 py-2 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    Edit Profile
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-white/5">
                                <DetailItem icon="mail" label="Business Email" value={vendor.email} />
                                <DetailItem icon="fingerprint" label="Vendor ID" value={vendor.id} mono />
                                <DetailItem icon="location_on" label="Registered Location" value={vendor.location || 'Pending Verification'} />
                                <DetailItem icon="map" label="Service Area" value={vendor.area || 'Not Set'} />
                                <DetailItem icon="chair" label="Total Seats" value={vendor.seats || 1} />
                                <DetailItem icon="verified_user" label="Security Status" value="Active & Encrypted" valueColor="text-emerald-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services Management */}
                <div className="mt-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-black tracking-tighter">Manage Services</h2>
                            <p className="text-xs text-slate-500 mt-1">Setup the treatments and services you offer to customers.</p>
                        </div>
                        <button
                            onClick={() => setIsAddingService(true)}
                            className="bg-primary text-white px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 hover:scale-[1.02] transition-all flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-lg">add</span> Add Service
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {services.map(service => (
                            <div key={service.id} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200 dark:border-white/5 flex items-center justify-between group">
                                <div>
                                    <h3 className="font-bold text-lg">{service.name}</h3>
                                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 uppercase font-black tracking-widest">
                                        <span>{service.duration} mins</span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-zinc-700"></span>
                                        <span className="text-primary">{service.price} Credits</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDeleteService(service.id)}
                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all"
                                >
                                    <span className="material-symbols-outlined">delete</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {services.length === 0 && (
                        <div className="bg-slate-50 dark:bg-zinc-900/50 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-3xl p-12 text-center">
                            <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-zinc-700 mb-2">spa</span>
                            <p className="text-sm font-bold text-slate-400">No services added yet. Click 'Add Service' to get started.</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Add Service Modal */}
            {isAddingService && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-white">
                    <form onSubmit={handleAddService} className="bg-zinc-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl">
                        <h2 className="text-2xl font-display font-bold mb-6">Add New Service</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Service Name</label>
                                <input
                                    required
                                    type="text"
                                    value={newService.name}
                                    onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 focus:border-primary text-white"
                                    placeholder="e.g. Full Facial"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Duration (min)</label>
                                    <input
                                        required
                                        type="number"
                                        value={newService.duration}
                                        onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 focus:border-primary text-white"
                                        placeholder="60"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Price (GC)</label>
                                    <input
                                        required
                                        type="number"
                                        value={newService.price}
                                        onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 focus:border-primary text-white"
                                        placeholder="1200"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 flex gap-3">
                            <button type="button" onClick={() => setIsAddingService(false)} className="flex-1 py-3 bg-white/5 rounded-xl font-bold text-sm">Cancel</button>
                            <button type="submit" className="flex-1 py-3 bg-primary rounded-xl font-bold text-sm">Create Service</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Edit Profile Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <form onSubmit={handleSave} className="bg-zinc-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-display font-bold text-white mb-6">Edit Business Profile</h2>

                        <div className="space-y-4">
                            {/* Logo Upload Area */}
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Business Logo</label>
                                <div className="border-2 border-dashed border-white/10 rounded-xl p-4 text-center hover:border-primary/50 transition-colors relative cursor-pointer">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {formData.image ? (
                                        <div className="h-24 w-24 mx-auto flex items-center justify-center bg-zinc-950 rounded-full border border-white/10 overflow-hidden">
                                            <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="py-4">
                                            <span className="material-symbols-outlined text-zinc-500 text-3xl mb-1">add_photo_alternate</span>
                                            <p className="text-xs text-zinc-400">Click to upload logo</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Business Name</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                />
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Registered Location</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="e.g. 123 Salon Street"
                                />
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Service Area (Neighborhood)</label>
                                <input
                                    type="text"
                                    value={formData.area}
                                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="e.g. Downtown, Lakeside"
                                />
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Total Seats / Stations</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={formData.seats}
                                    onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) || 1 })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 rounded-xl text-white font-bold text-sm tracking-wide"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 py-3 px-4 bg-primary hover:bg-primary-dark rounded-xl text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/20"
                            >
                                Save Profile
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

const DetailItem = ({ icon, label, value, mono, valueColor = "text-slate-900 dark:text-white" }) => (
    <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <span className="material-symbols-outlined text-[16px]">{icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
        </div>
        <p className={`font-medium ${mono ? 'font-mono text-sm tracking-tight' : 'text-base'} ${valueColor}`}>{value}</p>
    </div>
);
