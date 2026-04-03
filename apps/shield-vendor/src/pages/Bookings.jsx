import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/MockDB';
import { Check, X, Clock, Calendar, User, DollarSign, ChevronDown, CheckCircle, XCircle } from 'lucide-react';

const STATUS_CONFIG = {
    PENDING: { label: 'Pending', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
    ACCEPTED: { label: 'Confirmed', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
    DENIED: { label: 'Declined', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
    COMPLETED: { label: 'Completed', color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
    CANCELLED: { label: 'Cancelled', color: 'text-zinc-500', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' },
};

export default function Bookings({ vendor }) {
    const [bookings, setBookings] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending');
    const [expandedId, setExpandedId] = useState(null);
    const [actionLoading, setActionLoading] = useState(null);

    const load = async () => {
        if (!vendor?.id) return;
        setLoading(true);
        const data = await MockDB.getBookings(vendor.id, 'vendor');
        setBookings(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        const sData = await MockDB.getStaff(vendor.id);
        setStaffList(sData);
        setLoading(false);
    };

    useEffect(() => {
        load();
        const interval = setInterval(load, 10000);
        return () => clearInterval(interval);
    }, [vendor?.id]);

    const handleAction = async (bookingId, action, staffId = null) => {
        setActionLoading(bookingId + action);
        if (action === 'COMPLETE') {
            await MockDB.completeBooking(bookingId);
        } else if (action === 'CANCEL') {
            await MockDB.cancelBooking(bookingId, 'vendor');
        } else {
            await MockDB.handleBookingRequest(bookingId, action, staffId);
        }
        setActionLoading(null);
        load();
    };

    const pending = bookings.filter(b => b.status === 'PENDING');
    const confirmed = bookings.filter(b => b.status === 'ACCEPTED');
    const completed = bookings.filter(b => b.status === 'COMPLETED');
    const cancelled = bookings.filter(b => b.status === 'CANCELLED' || b.status === 'DENIED');

    const TABS = [
        { key: 'pending', label: 'Requests', list: pending, dot: 'bg-amber-400' },
        { key: 'confirmed', label: 'Confirmed', list: confirmed, dot: 'bg-green-400' },
        { key: 'completed', label: 'Completed', list: completed, dot: 'bg-purple-400' },
        { key: 'cancelled', label: 'Cancelled', list: cancelled, dot: 'bg-zinc-500' },
    ];

    const shown = TABS.find(t => t.key === activeTab)?.list ?? [];
    const totalRevenue = completed.reduce((sum, b) => sum + (Number(b.price) || 0), 0);

    return (
        <div className="flex-1 p-4 md:p-8 bg-background-dark text-white">
            {/* Header */}
            <div className="mb-10">
                <p className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Manage</p>
                <h1 className="font-display text-4xl font-black tracking-tight">Bookings</h1>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-5 mb-10">
                <StatCard icon={<Clock size={20} />} label="Pending" value={pending.length} color="text-amber-400" bg="bg-amber-400/10" urgent={pending.length > 0} />
                <StatCard icon={<Check size={20} />} label="Confirmed" value={confirmed.length} color="text-green-400" bg="bg-green-400/10" />
                <StatCard icon={<CheckCircle size={20} />} label="Completed" value={completed.length} color="text-purple-400" bg="bg-purple-400/10" />
                <StatCard icon={<DollarSign size={20} />} label="Revenue" value={`$${totalRevenue}`} color="text-primary" bg="bg-primary/10" />
            </div>

            {/* Tab Pills */}
            <div className="flex gap-3 mb-8 flex-wrap">
                {TABS.map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${activeTab === tab.key
                            ? 'bg-primary text-white shadow-lg shadow-primary/30'
                            : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                            }`}
                    >
                        {tab.label}
                        {tab.list.length > 0 && (
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-black ${activeTab === tab.key ? 'bg-white/20' : 'bg-white/10'}`}>
                                {tab.list.length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Booking Cards */}
            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 rounded-[2rem] bg-zinc-900/60 animate-pulse" />
                    ))}
                </div>
            ) : shown.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="size-20 rounded-full bg-zinc-900 flex items-center justify-center mb-4">
                        <Calendar size={28} className="text-zinc-600" />
                    </div>
                    <p className="font-bold text-zinc-400 text-lg">No {activeTab} bookings</p>
                    <p className="text-zinc-600 text-sm mt-1">
                        {activeTab === 'pending' ? 'New customer requests will appear here.' : 'Nothing here yet.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {shown.map(booking => (
                        <BookingCard
                            key={booking.id}
                            booking={booking}
                            staffList={staffList}
                            onAction={handleAction}
                            expanded={expandedId === booking.id}
                            onToggle={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
                            actionLoading={actionLoading}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function StatCard({ icon, label, value, color, bg, urgent }) {
    return (
        <div className={`bg-zinc-900/60 border ${urgent ? 'border-amber-400/30' : 'border-white/5'} rounded-[2rem] p-7 relative overflow-hidden`}>
            {urgent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400/0 via-amber-400 to-amber-400/0" />}
            <div className={`size-12 rounded-2xl ${bg} ${color} flex items-center justify-center mb-5`}>
                {icon}
            </div>
            <p className="text-3xl font-black text-white mb-1">{value}</p>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{label}</p>
        </div>
    );
}

function BookingCard({ booking, staffList, onAction, expanded, onToggle, actionLoading }) {
    const config = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;
    const isPending = booking.status === 'PENDING';
    const isConfirmed = booking.status === 'ACCEPTED';
    const isDone = booking.status === 'COMPLETED' || booking.status === 'CANCELLED' || booking.status === 'DENIED';
    const isLoading = (id) => actionLoading === booking.id + id;
    const [selectedStaff, setSelectedStaff] = useState(booking.staffId || '');

    return (
        <div className={`bg-zinc-900/60 border ${isPending ? 'border-primary/20' : isConfirmed ? 'border-green-400/10' : 'border-white/5'} rounded-[2rem] overflow-hidden transition-all duration-300`}>
            {/* Main Row */}
            <div className="p-6 flex items-center gap-6">
                {/* Avatar */}
                <div className={`size-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${booking.status === 'COMPLETED' ? 'bg-gradient-to-br from-purple-600 to-purple-800 shadow-purple-500/20' :
                    booking.status === 'CANCELLED' || booking.status === 'DENIED' ? 'bg-zinc-800' :
                        'bg-gradient-to-br from-primary to-purple-600 shadow-primary/20'
                    }`}>
                    <User size={24} className="text-white" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-bold text-lg truncate ${isDone && booking.status !== 'COMPLETED' ? 'text-zinc-500' : 'text-white'}`}>
                            {booking.customerName}
                        </h3>
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${config.color} ${config.bg} ${config.border} whitespace-nowrap`}>
                            {config.label}
                        </span>
                        {isPending && <span className="size-2 bg-amber-400 rounded-full animate-pulse" />}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-primary text-sm">spa</span>
                            {booking.serviceName}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={12} className="text-primary" /> {booking.time}
                        </span>
                        <span className="font-black text-primary text-sm">${booking.price}</span>
                        {booking.staffName && (
                            <span className="flex items-center gap-1 font-bold text-zinc-300">
                                <User size={12} className="text-zinc-500" /> {booking.staffName}
                            </span>
                        )}
                    </div>
                </div>

                {/* Inline Action Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                    {/* PENDING: Accept + Deny */}
                    {isPending && (
                        <>
                            {(!booking.staffId || booking.staffName === 'Anyone') && (
                                <select
                                    className="h-11 px-3 rounded-xl bg-zinc-800 text-white text-xs font-bold mr-2 outline-none border border-white/10"
                                    value={selectedStaff}
                                    onChange={(e) => setSelectedStaff(e.target.value)}
                                >
                                    <option value="">Assign Staff...</option>
                                    {staffList?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>
                            )}
                            <ActionBtn
                                onClick={() => onAction(booking.id, 'ACCEPT', selectedStaff)}
                                loading={isLoading('ACCEPT')}
                                disabled={(!booking.staffId || booking.staffName === 'Anyone') && !selectedStaff}
                                className="bg-green-500 hover:bg-green-400 shadow-lg shadow-green-500/30 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                                icon={<Check size={16} strokeWidth={3} />}
                                label="Accept"
                            />
                            <ActionBtn
                                onClick={() => onAction(booking.id, 'DENY')}
                                loading={isLoading('DENY')}
                                className="bg-red-500/10 hover:bg-red-500 border border-red-500/20 text-red-400 hover:text-white"
                                icon={<X size={16} strokeWidth={3} />}
                                label="Deny"
                            />
                        </>
                    )}

                    {/* CONFIRMED: Complete + Cancel */}
                    {isConfirmed && (
                        <>
                            <ActionBtn
                                onClick={() => onAction(booking.id, 'COMPLETE')}
                                loading={isLoading('COMPLETE')}
                                className="bg-purple-500 hover:bg-purple-400 shadow-lg shadow-purple-500/30 text-white"
                                icon={<CheckCircle size={16} strokeWidth={2} />}
                                label="Done"
                            />
                            <ActionBtn
                                onClick={() => onAction(booking.id, 'CANCEL')}
                                loading={isLoading('CANCEL')}
                                className="bg-zinc-800 hover:bg-red-500/20 border border-white/5 hover:border-red-500/30 text-zinc-400 hover:text-red-400"
                                icon={<XCircle size={16} strokeWidth={2} />}
                                label="Cancel"
                            />
                        </>
                    )}

                    {/* Expand toggle */}
                    <button
                        onClick={onToggle}
                        className={`size-11 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 transition-all duration-300 ${expanded ? 'rotate-180' : ''}`}
                    >
                        <ChevronDown size={18} />
                    </button>
                </div>
            </div>

            {/* Expanded Details */}
            {expanded && (
                <div className="px-6 pb-6 pt-0 border-t border-white/5">
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <DetailItem icon={<Calendar size={14} />} label="Date" value={booking.date} />
                        <DetailItem icon={<Clock size={14} />} label="Time" value={booking.time} />
                        {booking.staffName && (
                            <DetailItem icon={<User size={14} />} label="Assigned Staff" value={booking.staffName} />
                        )}
                        <DetailItem icon={<span className="material-symbols-outlined text-sm">spa</span>} label="Service" value={booking.serviceName} />
                        <DetailItem icon={<DollarSign size={14} />} label="Price" value={`$${booking.price}`} />
                        {booking.completedAt && (
                            <DetailItem icon={<CheckCircle size={14} />} label="Completed At" value={new Date(booking.completedAt).toLocaleString()} />
                        )}
                        {booking.cancelledAt && (
                            <DetailItem icon={<XCircle size={14} />} label="Cancelled At" value={new Date(booking.cancelledAt).toLocaleString()} />
                        )}
                        {booking.cancelledBy && (
                            <DetailItem icon={<User size={14} />} label="Cancelled By" value={booking.cancelledBy === 'vendor' ? 'Salon' : 'Customer'} />
                        )}
                        {booking.sharePantry && (
                            <div className="col-span-2">
                                <DetailItem
                                    icon={<span className="material-symbols-outlined text-sm">inventory_2</span>}
                                    label="Pantry Shared"
                                    value="Customer's product list is available"
                                    highlight
                                />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function ActionBtn({ onClick, loading, disabled, className, icon, label }) {
    return (
        <button
            onClick={onClick}
            disabled={loading || disabled}
            title={label}
            className={`h-11 px-4 rounded-xl flex items-center gap-2 transition-all active:scale-95 disabled:opacity-60 disabled:pointer-events-none text-xs font-bold ${className}`}
        >
            {loading ? <div className="size-4 border-2 border-current/30 border-t-current rounded-full animate-spin" /> : icon}
            <span className="hidden lg:inline">{label}</span>
        </button>
    );
}

function DetailItem({ icon, label, value, highlight }) {
    return (
        <div className={`flex items-start gap-3 p-3 rounded-xl ${highlight ? 'bg-primary/5 border border-primary/10' : 'bg-white/5'}`}>
            <div className={`mt-0.5 ${highlight ? 'text-primary' : 'text-zinc-500'}`}>{icon}</div>
            <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{label}</p>
                <p className={`text-sm font-bold mt-0.5 ${highlight ? 'text-primary' : 'text-white'}`}>{value}</p>
            </div>
        </div>
    );
}
