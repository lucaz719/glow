import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Calendar, MessageSquare, ShieldCheck, Clock } from 'lucide-react';
import { MockDB } from '../services/MockDB';
import { useTheme } from '../context/ThemeContext';

export default function StaffProfile({ user }) {
    const { staffId } = useParams();
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [staff, setStaff] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const db = await MockDB.getDB();
            let foundStaff = null;
            let foundVendor = null;

            // Find staff member across all vendors
            for (const vid in db.staff) {
                const s = db.staff[vid].find(m => m.id === staffId);
                if (s) {
                    foundStaff = s;
                    foundVendor = db.vendors[vid];
                    break;
                }
            }

            if (foundStaff) {
                const staffReviews = await MockDB.getStaffReviews(staffId);
                const avgRating = staffReviews.length > 0
                    ? (staffReviews.reduce((acc, r) => acc + r.rating, 0) / staffReviews.length).toFixed(1)
                    : 0;

                setStaff({ ...foundStaff, vendor: foundVendor, rating: parseFloat(avgRating), reviewCount: staffReviews.length });
                setReviews(staffReviews);
            }
            setLoading(false);
        };
        loadData();
    }, [staffId]);

    if (loading) return (
        <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-zinc-950 text-primary' : 'bg-gray-50 text-primary'}`}>
            <div className="size-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
    );

    if (!staff) return (
        <div className={`min-h-screen flex flex-col items-center justify-center p-8 text-center ${isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-slate-900'}`}>
            <h1 className="text-2xl font-black mb-4">Staff Member Not Found</h1>
            <button onClick={() => navigate(-1)} className="px-6 py-3 bg-primary text-white rounded-2xl font-bold">Go Back</button>
        </div>
    );

    const cardBg = isDark ? 'bg-zinc-900' : 'bg-white';
    const text = isDark ? 'text-white' : 'text-slate-900';
    const subtle = isDark ? 'text-zinc-500' : 'text-slate-500';
    const border = isDark ? 'border-white/5' : 'border-black/5';

    return (
        <div className={`min-h-screen ${isDark ? 'bg-zinc-950' : 'bg-gray-50'} ${text} pb-20`}>
            {/* Header */}
            <div className={`sticky top-0 z-50 p-5 flex items-center gap-4 backdrop-blur-xl ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'} border-b ${border}`}>
                <button onClick={() => navigate(-1)} className={`size-10 rounded-full flex items-center justify-center ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                    <ChevronLeft size={20} />
                </button>
                <h1 className="text-lg font-black tracking-tight">Specialist Profile</h1>
            </div>

            <main className="p-5 max-w-2xl mx-auto space-y-6">
                {/* Profile Card */}
                <div className={`${cardBg} rounded-[2.5rem] p-8 border ${border} shadow-xl relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -mr-24 -mt-24"></div>

                    <div className="flex flex-col items-center text-center relative z-10">
                        <div className="size-32 rounded-[2rem] bg-zinc-100 dark:bg-zinc-800 border-4 border-primary/10 overflow-hidden mb-6 shadow-inner">
                            {staff.image ? (
                                <img src={staff.image} alt={staff.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="material-symbols-outlined text-6xl text-primary/30 flex items-center justify-center h-full">person</span>
                            )}
                        </div>
                        <h2 className="text-2xl font-black tracking-tight mb-1">{staff.name}</h2>
                        <p className="text-primary font-black uppercase tracking-widest text-xs mb-4">{staff.role}</p>

                        <div className="flex items-center gap-4 bg-primary/5 rounded-2xl px-6 py-3 border border-primary/10">
                            <div className="text-center">
                                <p className="text-xl font-black">{staff.rating > 0 ? staff.rating : '—'}</p>
                                <div className="flex items-center gap-0.5 mt-0.5 justify-center">
                                    <Star size={10} fill="#fbbf24" className="text-yellow-400" />
                                    <span className={`text-[8px] font-bold uppercase tracking-widest ${subtle}`}>Rating</span>
                                </div>
                            </div>
                            <div className="w-px h-8 bg-primary/20"></div>
                            <div className="text-center">
                                <p className="text-xl font-black">{staff.reviewCount}</p>
                                <div className="flex items-center gap-0.5 mt-0.5 justify-center">
                                    <MessageSquare size={10} className="text-primary" />
                                    <span className={`text-[8px] font-bold uppercase tracking-widest ${subtle}`}>Reviews</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-white/5">
                        <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-3">About</h3>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
                            {staff.bio || `Specialist at ${staff.vendor?.name}. Known for excellence and customer satisfaction.`}
                        </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 p-4 rounded-2xl bg-zinc-100/50 dark:bg-white/5 border border-dashed border-slate-200 dark:border-white/10">
                        <ShieldCheck size={20} className="text-emerald-500 shrink-0" />
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest leading-none">Verified Professional</p>
                            <p className={`text-[10px] mt-1 ${subtle}`}>Partnered with {staff.vendor?.name}</p>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <section>
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="font-black text-sm uppercase tracking-widest">Client Reviews</h3>
                        <span className={`text-xs font-bold ${subtle}`}>{reviews.length} total</span>
                    </div>

                    <div className="space-y-4">
                        {reviews.length > 0 ? (
                            reviews.map(review => (
                                <div key={review.id} className={`${cardBg} rounded-3xl p-5 border ${border}`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                                                {review.customerName?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <p className="text-xs font-black">{review.customerName || 'Anonymous'}</p>
                                                <p className={`text-[9px] ${subtle}`}>{new Date(review.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={10}
                                                    fill={i < review.rating ? "#fbbf24" : "none"}
                                                    className={i < review.rating ? "text-yellow-400" : isDark ? "text-zinc-700" : "text-gray-200"}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
                                        "{review.comment}"
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div className={`${cardBg} rounded-3xl p-12 text-center border ${border} border-dashed`}>
                                <MessageSquare size={32} className="mx-auto text-primary/20 mb-3" />
                                <p className={`text-xs font-bold ${subtle}`}>No reviews yet. Be the first to book and rate!</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {/* Book with this specialist CTA */}
            <div className={`fixed bottom-0 left-0 right-0 p-5 backdrop-blur-xl border-t ${border} ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'}`}>
                <button
                    onClick={() => navigate('/booking', { state: { vendor: staff.vendor } })}
                    className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                    <Calendar size={18} />
                    Book with {staff.name.split(' ')[0]}
                </button>
            </div>
        </div>
    );
}
