import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';

export default function StaffManagement({ vendor }) {
    const [staff, setStaff] = useState([]);
    const [isAddingStaff, setIsAddingStaff] = useState(false);
    const [isEditingStaff, setIsEditingStaff] = useState(null);
    const [formData, setFormData] = useState({ name: '', role: '', bio: '', image: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (vendor?.id) {
            loadStaff();
        }
    }, [vendor?.id]);

    const loadStaff = async () => {
        setLoading(true);
        const [sData, bData] = await Promise.all([
            MockDB.getStaff(vendor.id),
            MockDB.getBookings(vendor.id, 'vendor')
        ]);

        const completedBookings = bData.filter(b => b.status === 'COMPLETED');

        const enrichedStaff = sData.map(member => {
            const history = completedBookings.filter(b => b.staffId === member.id);
            const totalMins = history.reduce((sum, b) => sum + (Number(b.duration) || 60), 0);

            const monthly = {};
            history.forEach(b => {
                const date = new Date(b.completedAt || b.date);
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                monthly[key] = (monthly[key] || 0) + (Number(b.duration) || 60);
            });

            return {
                ...member,
                workedMinutes: totalMins,
                monthlyWorkedMinutes: monthly,
                serviceHistory: history.sort((a, b) => new Date(b.completedAt || b.date) - new Date(a.completedAt || a.date))
            };
        });

        setStaff(enrichedStaff);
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditingStaff) {
            const res = await MockDB.updateStaff(vendor.id, isEditingStaff.id, formData);
            if (res.success) {
                setIsEditingStaff(null);
                loadStaff();
            }
        } else {
            const res = await MockDB.addStaff(vendor.id, formData);
            if (res.success) {
                setIsAddingStaff(false);
                loadStaff();
            }
        }
        setFormData({ name: '', role: '', bio: '', image: '' });
    };

    const handleDelete = async (staffId) => {
        if (window.confirm('Are you sure you want to remove this staff member?')) {
            const res = await MockDB.deleteStaff(vendor.id, staffId);
            if (res.success) {
                loadStaff();
            }
        }
    };

    if (!vendor) return null;

    return (
        <div className="pb-24 md:pb-0 font-sans text-slate-900 dark:text-white transition-all duration-300 bg-background-light dark:bg-background-dark">
            <main className="p-4 md:p-8 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div>
                        <h1 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">Staff Management</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Manage your team, their profiles, and see their performance ratings.</p>
                    </div>
                    <button
                        onClick={() => {
                            setFormData({ name: '', role: '', bio: '', image: '' });
                            setIsAddingStaff(true);
                        }}
                        className="bg-primary text-white px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-lg">person_add</span> Add Team Member
                    </button>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="size-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {staff.map(member => (
                            <div key={member.id} className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-slate-200 dark:border-white/5 shadow-xl relative group overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors"></div>

                                <div className="flex items-start gap-4 relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-primary/10 flex items-center justify-center overflow-hidden shrink-0">
                                        {member.image ? (
                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="material-symbols-outlined text-3xl text-primary/50">person</span>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold truncate">{member.name}</h3>
                                        <p className="text-xs text-primary font-black uppercase tracking-widest">{member.role}</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <span className="material-symbols-outlined text-yellow-400 text-sm fill-1">star</span>
                                            <span className="text-sm font-bold">{member.rating > 0 ? member.rating : 'No ratings'}</span>
                                            <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">({member.reviewCount || 0} reviews)</span>
                                        </div>
                                        <div className="mt-1 flex items-center gap-1 text-[10px] text-zinc-500 font-black uppercase tracking-widest">
                                            <span className="material-symbols-outlined text-[14px]">schedule</span>
                                            Total: {member.workedMinutes ? Math.floor(member.workedMinutes / 60) + 'h ' + (member.workedMinutes % 60) + 'm' : '0h 0m'}
                                        </div>
                                        {member.monthlyWorkedMinutes && Object.keys(member.monthlyWorkedMinutes).length > 0 && (
                                            <div className="mt-2 space-y-1">
                                                <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest border-b border-white/5 pb-1">Monthly Breakdown</p>
                                                {Object.entries(member.monthlyWorkedMinutes).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 3).map(([month, mins]) => (
                                                    <div key={month} className="flex justify-between text-[10px] font-bold text-zinc-500">
                                                        <span>{new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                                                        <span className="text-primary">{Math.floor(mins / 60)}h {mins % 60}m</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        {member.serviceHistory && member.serviceHistory.length > 0 && (
                                            <div className="mt-4 space-y-2 pt-2 border-t border-white/5">
                                                <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Service Log</p>
                                                <div className="max-h-40 overflow-y-auto no-scrollbar space-y-2">
                                                    {member.serviceHistory.map((service, idx) => (
                                                        <div key={idx} className="bg-white/5 p-2 rounded-xl text-[10px] border border-white/5">
                                                            <div className="flex justify-between font-bold text-white mb-1">
                                                                <span>{service.serviceName}</span>
                                                                <span className="text-primary">{service.duration || 60}m</span>
                                                            </div>
                                                            <div className="flex justify-between text-zinc-500 font-medium">
                                                                <span>{service.customerName}</span>
                                                                <span>{service.date} • {service.time}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
                                    <p className="text-sm text-slate-500 dark:text-zinc-400 line-clamp-2">{member.bio || 'No bio provided.'}</p>
                                </div>

                                <div className="mt-6 flex gap-2">
                                    <button
                                        onClick={() => {
                                            setFormData({ name: member.name, role: member.role, bio: member.bio, image: member.image });
                                            setIsEditingStaff(member);
                                        }}
                                        className="flex-1 py-2 text-xs font-bold uppercase tracking-widest bg-slate-50 dark:bg-white/5 hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(member.id)}
                                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all"
                                    >
                                        <span className="material-symbols-outlined text-lg">delete</span>
                                    </button>
                                </div>
                            </div>
                        ))}

                        {staff.length === 0 && (
                            <div className="lg:col-span-3 bg-slate-50 dark:bg-zinc-900/50 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-3xl p-16 text-center">
                                <span className="material-symbols-outlined text-5xl text-slate-300 dark:text-zinc-700 mb-4">groups</span>
                                <h3 className="text-xl font-bold text-slate-400 mb-2">Build Your Team</h3>
                                <p className="text-sm text-slate-400 max-w-xs mx-auto">Add your stylists and specialists so customers can book with them directly.</p>
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* Add / Edit Staff Modal */}
            {(isAddingStaff || isEditingStaff) && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-white">
                    <form onSubmit={handleSubmit} className="bg-zinc-900 border border-white/10 rounded-3xl p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-black mb-6">{isEditingStaff ? 'Edit Team Member' : 'Add Team Member'}</h2>

                        <div className="space-y-6">
                            {/* Profile Image Upload */}
                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-3">Profile Photo</label>
                                <div className="flex items-center gap-6">
                                    <div className="w-24 h-24 rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                                        {formData.image ? (
                                            <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="material-symbols-outlined text-4xl text-zinc-800">add_a_photo</span>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                                                Choose Image
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-zinc-500 mt-2">Recommended: 400x400 square image</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 focus:border-primary text-white text-sm"
                                        placeholder="e.g. Sarah J. Smith"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Professional Role</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 focus:border-primary text-white text-sm"
                                        placeholder="e.g. Senior Stylist"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-widest font-bold text-zinc-500 block mb-2">Short Bio</label>
                                <textarea
                                    rows="3"
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 focus:border-primary text-white text-sm resize-none"
                                    placeholder="Briefly describe their expertise and experience..."
                                />
                            </div>
                        </div>

                        <div className="mt-10 flex gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsAddingStaff(false);
                                    setIsEditingStaff(null);
                                }}
                                className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 py-4 bg-primary rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all"
                            >
                                {isEditingStaff ? 'Update Member' : 'Add to Team'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
