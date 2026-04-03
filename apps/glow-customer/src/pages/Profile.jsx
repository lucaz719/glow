import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Settings, ShieldCheck, Trophy, Leaf, Wallet, ChevronRight, LogOut, Heart, Calendar, XCircle, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAppContext } from '../context/AppContext';
import { MockDB } from '../services/MockDB';
import PageHeader from '../components/layout/PageHeader';

export default function Profile({ user, onLogout }) {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [bookings, setBookings] = useState([]);
    const [cancellingId, setCancellingId] = useState(null);

    const loadBookings = async () => {
        if (user?.id) {
            const data = await MockDB.getBookings(user.id, 'customer');
            setBookings(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        }
    };

    useEffect(() => {
        loadBookings();
    }, [user?.id]);

    const handleCancel = async (bookingId) => {
        setCancellingId(bookingId);
        await MockDB.cancelBooking(bookingId, 'customer');
        setCancellingId(null);
        loadBookings();
    };

    // Use real user data or fallbacks
    const userName = user?.name || 'Guest User';
    const userCredits = user?.credits?.toLocaleString() || '0';
    const userLevel = 'Glow Initiate'; // Could be calculated based on credits

    const stats = [
        { label: 'Glow Credits', value: userCredits, icon: Wallet, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        { label: 'Verified Scans', value: user?.pantry?.length || 0, icon: ShieldCheck, color: 'text-primary', bg: 'bg-primary/10' },
        { label: 'Impact', value: 'High', icon: Leaf, color: 'text-green-500', bg: 'bg-green-500/10' },
    ];

    const menuItems = [
        { label: 'Skin Health Report', icon: ShieldCheck, path: '/challenges' },
        { label: 'My Favorites', icon: Heart, path: '/marketplace' },
        { label: 'Routine Settings', icon: Settings, path: '/scheduler' },
        { label: 'Wallet & Rewards', icon: Wallet, path: '/wallet' },
    ];

    return (
        <div className={`min-h-screen pb-24 ${isDark ? 'bg-background-dark text-white' : 'bg-background-light text-slate-900'}`}>
            <PageHeader title="My Profile" rightElement={
                <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
                    <Settings size={20} />
                </button>
            } />

            <main className="px-6 py-8">
                {/* User Info */}
                <div className="flex flex-col items-center mb-10">
                    <div className="relative mb-4">
                        <div className="size-24 rounded-full border-4 border-primary p-1 shadow-xl shadow-primary/20">
                            <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: `url("https://ui-avatars.com/api/?name=${userName}&background=random")` }}></div>
                        </div>
                        <div className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-background-dark">
                            <ShieldCheck size={14} />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold font-display">{userName}</h2>
                    <p className="text-slate-500 dark:text-gray-400 text-sm">Member since 2024</p>
                </div>

                {/* Horizontal Stats */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 shadow-sm">
                            <div className={`size-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-2`}>
                                <stat.icon size={20} />
                            </div>
                            <p className="text-sm font-bold">{stat.value}</p>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Profile Completion */}
                <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-6 text-white mb-10 shadow-lg shadow-primary/20">
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-80">Current Status</p>
                        <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">{userLevel}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-4 italic">"Every scan counts."</h3>
                    <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[60%]"></div>
                    </div>
                </div>

                {/* Booking History */}
                <div className="mb-10">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">My Bookings</h3>
                    <div className="space-y-3">
                        {bookings.length > 0 ? bookings.map(booking => {
                            const canCancel = booking.status === 'PENDING' || booking.status === 'ACCEPTED';
                            const statusStyle =
                                booking.status === 'ACCEPTED' ? 'bg-green-500/10 text-green-500' :
                                    booking.status === 'COMPLETED' ? 'bg-purple-500/10 text-purple-400' :
                                        booking.status === 'CANCELLED' ? 'bg-zinc-500/10 text-zinc-500' :
                                            booking.status === 'DENIED' ? 'bg-red-500/10 text-red-500' :
                                                'bg-amber-500/10 text-amber-500';
                            const statusLabel =
                                booking.status === 'ACCEPTED' ? 'Confirmed' :
                                    booking.status === 'COMPLETED' ? 'Completed' :
                                        booking.status === 'CANCELLED' ? 'Cancelled' :
                                            booking.status === 'DENIED' ? 'Declined' : 'Pending';
                            return (
                                <div key={booking.id} className={`p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 transition-all ${booking.status === 'CANCELLED' || booking.status === 'DENIED' ? 'opacity-60' : ''
                                    }`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`size-10 rounded-xl flex items-center justify-center ${booking.status === 'COMPLETED' ? 'bg-purple-500/10 text-purple-400' :
                                                    booking.status === 'CANCELLED' || booking.status === 'DENIED' ? 'bg-slate-100 dark:bg-zinc-800 text-slate-400' :
                                                        'bg-slate-100 dark:bg-zinc-800 text-primary'
                                                }`}>
                                                {booking.status === 'COMPLETED' ? <CheckCircle size={18} /> : <Calendar size={18} />}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm tracking-tight">{booking.serviceName}</p>
                                                <p className="text-[10px] text-gray-500 uppercase tracking-wider">{booking.vendorName} • {booking.date} • {booking.time}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${statusStyle}`}>
                                                {statusLabel}
                                            </span>
                                            {canCancel && (
                                                <button
                                                    onClick={() => handleCancel(booking.id)}
                                                    disabled={cancellingId === booking.id}
                                                    className="size-7 rounded-full bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center text-red-400 transition-all active:scale-95 disabled:opacity-50"
                                                    title="Cancel booking"
                                                >
                                                    {cancellingId === booking.id
                                                        ? <div className="size-3 border border-red-400/40 border-t-red-400 rounded-full animate-spin" />
                                                        : <XCircle size={14} />}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    {booking.status === 'COMPLETED' && booking.completedAt && (
                                        <p className="text-[10px] text-purple-400/70 mt-2 pl-14">Completed {new Date(booking.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                                    )}
                                    {booking.status === 'CANCELLED' && booking.cancelledBy && (
                                        <p className="text-[10px] text-zinc-500 mt-2 pl-14">Cancelled by {booking.cancelledBy === 'vendor' ? 'salon' : 'you'}</p>
                                    )}
                                </div>
                            );
                        }) : (
                            <p className="text-xs text-gray-500 italic text-center py-4">No bookings found.</p>
                        )}
                    </div>
                </div>

                {/* Menu List */}
                <div className="space-y-4">
                    {menuItems.map((item, i) => (
                        <button
                            key={i}
                            onClick={() => navigate(item.path)}
                            className="w-full flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 active:scale-95 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="size-10 bg-slate-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-primary transition-colors">
                                    <item.icon size={20} />
                                </div>
                                <span className="font-bold">{item.label}</span>
                            </div>
                            <ChevronRight size={20} className="text-slate-300 dark:text-gray-600 group-hover:text-primary transition-colors" />
                        </button>
                    ))}
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 active:scale-95 transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="size-10 bg-slate-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-red-500/50">
                                <LogOut size={20} />
                            </div>
                            <span className="font-bold text-red-500/80">Log Out</span>
                        </div>
                    </button>
                </div>
            </main>

            {/* Bottom Tab Bar (Local instance for profile context) */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 glass-nav px-8 flex items-center justify-between z-50">
                <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined fill-1">analytics</span>
                    <span className="text-[10px] font-bold">Profile</span>
                </button>
                <div className="relative -top-6">
                    <button onClick={() => navigate('/scan')} className="size-14 rounded-full bg-primary shadow-xl shadow-primary/40 flex items-center justify-center text-white active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-3xl">add</span>
                    </button>
                </div>
                <button onClick={() => navigate('/marketplace')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">shopping_bag</span>
                    <span className="text-[10px] font-bold">Shop</span>
                </button>
                <button onClick={() => navigate('/challenges')} className="flex flex-col items-center gap-1 text-gray-400">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="text-[10px] font-bold">Journey</span>
                </button>
            </nav>
        </div>
    );
}
