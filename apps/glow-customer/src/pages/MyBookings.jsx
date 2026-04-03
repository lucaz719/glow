import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Clock, Star, MessageSquare, Check, X, User } from 'lucide-react';
import { MockDB } from '../services/MockDB';
import { useTheme } from '../context/ThemeContext';

export default function MyBookings({ user }) {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isRating, setIsRating] = useState(null); // booking object
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user?.id) {
            loadBookings();
        }
    }, [user?.id]);

    const loadBookings = async () => {
        setLoading(true);
        const data = await MockDB.getBookings(user.id, 'customer');
        setBookings(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        setLoading(false);
    };

    const handleRateSubmit = async (e) => {
        e.preventDefault();
        if (!isRating.staffId) return;

        setSubmitting(true);
        const res = await MockDB.addStaffReview(isRating.staffId, {
            customerId: user.id,
            customerName: user.name,
            rating,
            comment,
            bookingId: isRating.id
        });

        if (res.success) {
            // Mark booking as reviewed (optional, could add a flag to MockDB)
            setIsRating(null);
            setRating(5);
            setComment('');
            loadBookings();
        }
        setSubmitting(false);
    };

    const cardBg = isDark ? 'bg-zinc-900' : 'bg-white';
    const text = isDark ? 'text-white' : 'text-slate-900';
    const subtle = isDark ? 'text-zinc-500' : 'text-slate-500';
    const border = isDark ? 'border-white/5' : 'border-black/5';

    if (loading) return (
        <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-zinc-950 text-primary' : 'bg-gray-50 text-primary'}`}>
            <div className="size-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
    );

    const upcoming = bookings.filter(b => b.status === 'ACCEPTED' || b.status === 'PENDING');
    const completed = bookings.filter(b => b.status === 'COMPLETED');
    const cancelled = bookings.filter(b => b.status === 'CANCELLED' || b.status === 'DENIED');

    return (
        <div className={`min-h-screen ${isDark ? 'bg-zinc-950' : 'bg-gray-50'} ${text} pb-20`}>
            {/* Header */}
            <div className={`sticky top-0 z-50 p-5 flex items-center gap-4 backdrop-blur-xl ${isDark ? 'bg-zinc-950/80' : 'bg-white/80'} border-b ${border}`}>
                <button onClick={() => navigate(-1)} className={`size-10 rounded-full flex items-center justify-center ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                    <ChevronLeft size={20} />
                </button>
                <h1 className="text-lg font-black tracking-tight">My Bookings</h1>
            </div>

            <main className="p-5 max-w-2xl mx-auto space-y-8">
                {/* Upcoming */}
                <section>
                    <h2 className="text-xs font-black uppercase tracking-widest text-primary mb-4 px-2">Upcoming & Pending</h2>
                    <div className="space-y-4">
                        {upcoming.length > 0 ? (
                            upcoming.map(booking => (
                                <BookingCard key={booking.id} booking={booking} isDark={isDark} navigate={navigate} />
                            ))
                        ) : (
                            <p className={`text-center py-8 text-xs font-bold ${subtle}`}>No upcoming appointments.</p>
                        )}
                    </div>
                </section>

                {/* Completed */}
                <section>
                    <h2 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-4 px-2">Past Services</h2>
                    <div className="space-y-4">
                        {completed.length > 0 ? (
                            completed.map(booking => (
                                <BookingCard
                                    key={booking.id}
                                    booking={booking}
                                    isDark={isDark}
                                    navigate={navigate}
                                    onRate={() => setIsRating(booking)}
                                />
                            ))
                        ) : (
                            <p className={`text-center py-8 text-xs font-bold ${subtle}`}>No past services found.</p>
                        )}
                    </div>
                </section>

                {/* Cancelled */}
                {cancelled.length > 0 && (
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-widest text-red-500 mb-4 px-2">Cancelled</h2>
                        <div className="space-y-4">
                            {cancelled.map(booking => (
                                <BookingCard key={booking.id} booking={booking} isDark={isDark} navigate={navigate} />
                            ))}
                        </div>
                    </section>
                )}
            </main>

            {/* Rating Modal */}
            {isRating && (
                <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <form
                        onSubmit={handleRateSubmit}
                        className="bg-zinc-900 border border-white/10 rounded-t-[2.5rem] md:rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom duration-300"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-black text-white">Rate Service</h2>
                            <button type="button" onClick={() => setIsRating(null)} className="text-zinc-500 p-2"><X size={20} /></button>
                        </div>

                        <div className="flex flex-col items-center mb-8">
                            <div className="size-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                                <User size={40} />
                            </div>
                            <h3 className="text-lg font-bold text-white">{isRating.staffName}</h3>
                            <p className="text-xs text-zinc-500 uppercase font-black tracking-widest mt-1">{isRating.serviceName}</p>
                        </div>

                        <div className="flex justify-center gap-3 mb-8">
                            {[1, 2, 3, 4, 5].map(i => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setRating(i)}
                                    className={`size-12 rounded-2xl flex items-center justify-center transition-all ${i <= rating ? 'bg-yellow-400 text-black' : 'bg-white/5 text-zinc-600'}`}
                                >
                                    <Star size={24} fill={i <= rating ? "currentColor" : "none"} />
                                </button>
                            ))}
                        </div>

                        <textarea
                            required
                            rows="4"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full bg-zinc-950 border border-white/10 rounded-2xl p-4 text-white text-sm focus:border-primary focus:outline-none mb-6"
                            placeholder="How was your experience with the specialist?"
                        />

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
                        >
                            {submitting ? 'Submitting...' : 'Post Review'}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

function BookingCard({ booking, isDark, navigate, onRate }) {
    const cardBg = isDark ? 'bg-zinc-900' : 'bg-white';
    const text = isDark ? 'text-white' : 'text-slate-900';
    const subtle = isDark ? 'text-zinc-500' : 'text-slate-500';
    const border = isDark ? 'border-white/5' : 'border-black/5';

    const statusColors = {
        'PENDING': 'bg-amber-500/10 text-amber-600',
        'ACCEPTED': 'bg-blue-500/10 text-blue-600',
        'COMPLETED': 'bg-green-500/10 text-green-600',
        'CANCELLED': 'bg-red-500/10 text-red-600',
        'DENIED': 'bg-red-500/10 text-red-600'
    };

    return (
        <div className={`${cardBg} rounded-[2rem] p-6 border ${border} shadow-lg relative overflow-hidden group`}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase tracking-[0.1em] ${statusColors[booking.status]}`}>
                            {booking.status}
                        </span>
                        <span className={`text-[10px] font-bold ${subtle}`}>
                            Created {new Date(booking.createdAt).toLocaleDateString()}
                        </span>
                    </div>

                    <h3 className="text-lg font-black tracking-tight mb-2">{booking.serviceName}</h3>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-primary">
                            <MapPin size={14} />
                            <span>{booking.vendorName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                            <Calendar size={14} className={subtle} />
                            <span className={text}>{booking.date}</span>
                            <span className="w-1 h-1 bg-current opacity-20 rounded-full"></span>
                            <Clock size={14} className={subtle} />
                            <span className={text}>{booking.time}</span>
                        </div>
                        {booking.staffName && (
                            <div
                                onClick={() => booking.staffId && navigate(`/staff/${booking.staffId}`)}
                                className={`flex items-center gap-2 text-xs p-2 rounded-xl border ${border} bg-white/5 hover:bg-primary/5 cursor-pointer transition-colors max-w-fit`}
                            >
                                <User size={14} className="text-primary" />
                                <span className="font-bold">Specialist: {booking.staffName}</span>
                                {booking.staffId && <ChevronRight size={12} className={subtle} />}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col items-end justify-between self-stretch">
                    <p className="text-xl font-black text-primary">${booking.price}</p>

                    {booking.status === 'COMPLETED' && onRate && (
                        <button
                            onClick={onRate}
                            className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                        >
                            Rate Specialist
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
