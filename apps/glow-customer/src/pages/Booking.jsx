import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Star, Share2, Check, ChevronLeft, Clock, AlertCircle, ChevronRight, Calendar, Home, Info } from 'lucide-react';
import { MockDB } from '../services/MockDB';

const TIMES = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'];
const DAYS = (() => {
    const days = [];
    const today = new Date();
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        days.push({
            label: i === 0 ? 'Today' : dayNames[d.getDay()],
            num: d.getDate(),
            full: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
        });
    }
    return days;
})();

export default function Booking({ user }) {
    const { isDark } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const vendor = location.state?.vendor;

    const [services, setServices] = useState([]);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedDay, setSelectedDay] = useState(DAYS[0]);
    const [selectedTime, setSelectedTime] = useState(null);
    const [staff, setStaff] = useState([]);
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [sharePantry, setSharePantry] = useState(true);
    const [stage, setStage] = useState('book'); // book | success
    const [loading, setLoading] = useState(false);
    const [servicesLoading, setServicesLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (vendor?.id) {
            MockDB.getVendorServices(vendor.id).then(data => {
                setServices(data);
                setServicesLoading(false);
            });
            MockDB.getStaff(vendor.id).then(data => {
                setStaff(data);
            });
        } else {
            setServicesLoading(false);
        }
    }, [vendor?.id]);

    // Re-fetch booked slots whenever vendor or selected day changes
    useEffect(() => {
        if (vendor?.id && selectedDay?.full) {
            MockDB.getBookedSlots(vendor.id, selectedDay.full).then(slots => {
                setBookedSlots(slots);
                // If the currently selected time got booked, deselect it
                if (slots.includes(selectedTime)) setSelectedTime(null);
            });
        }
    }, [vendor?.id, selectedDay?.full]);

    const handleBook = async () => {
        if (!selectedService || !selectedTime) {
            setError('Please select a service and time slot to continue.');
            return;
        }
        setError(null);
        setLoading(true);
        const res = await MockDB.requestBooking({
            vendorId: vendor.id,
            vendorName: vendor.name,
            customerId: user?.id,
            customerName: user?.name,
            serviceId: selectedService.id,
            serviceName: selectedService.name,
            price: selectedService.price,
            duration: selectedService.duration,
            date: selectedDay.full,
            time: selectedTime,
            staffId: selectedStaff?.id || null,
            staffName: selectedStaff?.name || 'Anyone',
            sharePantry,
        });
        setLoading(false);
        if (res.success) setStage('success');
        else setError('Booking failed. Please try again.');
    };

    // No vendor selected — redirect
    if (!vendor) {
        return (
            <div className={`min-h-screen flex flex-col items-center justify-center p-8 gap-6 ${isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-slate-900'}`}>
                <div className="size-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-4xl">store</span>
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-bold mb-2">No Salon Selected</h2>
                    <p className="text-sm text-zinc-400">Please find a salon from the search page to continue booking.</p>
                </div>
                <button onClick={() => navigate('/search')} className="px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/30 active:scale-95 transition-all">
                    Find a Salon
                </button>
            </div>
        );
    }

    // Success Screen
    if (stage === 'success') {
        return (
            <div className={`min-h-screen flex flex-col ${isDark ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-slate-900'}`}>
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    {/* Animated Check */}
                    <div className="relative mb-8">
                        <div className="size-32 rounded-full bg-green-500 flex items-center justify-center shadow-2xl shadow-green-500/30 animate-bounce">
                            <Check size={56} className="text-white" strokeWidth={3} />
                        </div>
                        <div className="absolute inset-0 rounded-full bg-green-500/20 scale-125 animate-ping" />
                    </div>
                    <h1 className="text-3xl font-black mb-2">Request Sent! 🎉</h1>
                    <p className={`text-sm mb-8 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                        Your booking request has been sent to <strong>{vendor.name}</strong>.<br />You'll get notified when they confirm.
                    </p>

                    {/* Booking Summary Card */}
                    <div className={`w-full max-w-sm rounded-3xl p-6 border text-left space-y-4 mb-8 ${isDark ? 'bg-zinc-900 border-white/5' : 'bg-white border-black/5'} shadow-xl`}>
                        <h3 className="font-bold text-xs uppercase tracking-widest text-primary">Booking Summary</h3>
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-lg">spa</span>
                            </div>
                            <div>
                                <p className="font-bold text-sm">{selectedService?.name}</p>
                                <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>{selectedService?.duration} minutes</p>
                            </div>
                            <p className="ml-auto font-black text-primary">${selectedService?.price}</p>
                        </div>
                        <div className="h-px bg-current opacity-5 w-full" />
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Calendar size={18} className="text-primary" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">{selectedDay.full}</p>
                                <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>{selectedTime}</p>
                            </div>
                        </div>
                        {sharePantry && (
                            <>
                                <div className="h-px bg-current opacity-5 w-full" />
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                                        <Share2 size={18} className="text-green-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-green-500">Pantry Data Shared</p>
                                        <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>Aesthetician notified of your products</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="flex gap-3 w-full max-w-sm">
                        <button onClick={() => navigate('/')} className={`flex-1 py-4 rounded-2xl font-bold text-sm ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-gray-100 text-slate-700'} active:scale-95 transition-all`}>
                            Go Home
                        </button>
                        <button onClick={() => navigate('/search')} className="flex-1 py-4 rounded-2xl font-bold text-sm bg-primary text-white shadow-lg shadow-primary/30 active:scale-95 transition-all">
                            Find More
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const salonBg = isDark ? 'bg-zinc-950' : 'bg-gray-50';
    const cardBg = isDark ? 'bg-zinc-900' : 'bg-white';
    const text = isDark ? 'text-white' : 'text-slate-900';
    const subtle = isDark ? 'text-zinc-400' : 'text-slate-500';
    const border = isDark ? 'border-white/5' : 'border-black/5';

    return (
        <div className={`min-h-screen ${salonBg} ${text} pb-32`}>
            {/* Hero Banner */}
            <div className="relative h-72 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=800&auto=format&fit=crop')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Back button */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                    <button
                        onClick={() => navigate('/search')}
                        className="size-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-all pointer-events-auto"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="size-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-all pointer-events-auto"
                    >
                        <Home size={18} />
                    </button>
                </div>

                {/* Salon Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-end justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] font-black bg-primary text-white px-2 py-0.5 rounded-full uppercase tracking-widest">Open Now</span>
                                <div className="flex items-center gap-1">
                                    <Star size={12} fill="#fbbf24" className="text-yellow-400" />
                                    <span className="text-yellow-400 text-xs font-bold">4.9</span>
                                    <span className="text-white/50 text-xs">(128 reviews)</span>
                                </div>
                            </div>
                            <h1 className="text-2xl font-black text-white leading-tight">{vendor.name}</h1>
                            <p className="text-white/60 text-sm flex items-center gap-1 mt-1">
                                <MapPin size={12} /> {vendor.area || 'Nearby'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rounded content panel */}
            <div className={`relative -mt-4 rounded-t-[2rem] ${salonBg} px-5 pt-6`}>

                {/* Error */}
                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400">
                        <AlertCircle size={18} />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* ── SERVICE SELECTION ── */}
                <section className="mb-8">
                    <h2 className={`font-bold text-xs uppercase tracking-widest ${subtle} mb-4`}>Select a Service</h2>
                    {servicesLoading ? (
                        <div className="space-y-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={`h-20 rounded-2xl ${isDark ? 'bg-zinc-800' : 'bg-gray-100'} animate-pulse`} />
                            ))}
                        </div>
                    ) : services.length > 0 ? (
                        <div className="space-y-3">
                            {services.map(service => {
                                const selected = selectedService?.id === service.id;
                                return (
                                    <div
                                        key={service.id}
                                        onClick={() => setSelectedService(service)}
                                        className={`rounded-2xl p-4 flex items-center justify-between border cursor-pointer transition-all active:scale-[0.98] ${selected
                                            ? 'bg-primary/10 border-primary/50 shadow-lg shadow-primary/10'
                                            : `${cardBg} ${border}`
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`size-12 rounded-xl flex items-center justify-center ${selected ? 'bg-primary' : isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                                                <span className={`material-symbols-outlined text-xl ${selected ? 'text-white' : 'text-primary'}`}>spa</span>
                                            </div>
                                            <div>
                                                <p className={`font-bold text-sm ${selected ? 'text-primary' : text}`}>{service.name}</p>
                                                <p className={`text-xs flex items-center gap-1 mt-0.5 ${subtle}`}>
                                                    <Clock size={10} /> {service.duration} min
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <p className={`font-black text-base ${selected ? 'text-primary' : text}`}>${service.price}</p>
                                            <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${selected ? 'bg-primary border-primary' : isDark ? 'border-zinc-600' : 'border-gray-200'}`}>
                                                {selected && <Check size={12} className="text-white" strokeWidth={3} />}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className={`text-center py-10 rounded-2xl border ${isDark ? 'bg-zinc-900 border-white/5' : 'bg-white border-black/5'}`}>
                            <span className="material-symbols-outlined text-4xl text-primary/30 mb-2">spa</span>
                            <p className={`font-bold ${text}`}>No services listed yet</p>
                            <p className={`text-xs mt-1 ${subtle}`}>The vendor hasn't added any services.</p>
                        </div>
                    )}
                </section>

                {/* ── STAFF SELECTION ── */}
                {staff.length > 0 && (
                    <section className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className={`font-bold text-xs uppercase tracking-widest ${subtle}`}>Select a Specialist (Optional)</h2>
                            {selectedStaff && (
                                <button
                                    onClick={() => setSelectedStaff(null)}
                                    className="text-[10px] font-black text-primary uppercase tracking-widest"
                                >
                                    Clear Selection
                                </button>
                            )}
                        </div>
                        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                            {staff.map(member => {
                                const selected = selectedStaff?.id === member.id;
                                return (
                                    <div
                                        key={member.id}
                                        onClick={() => setSelectedStaff(selected ? null : member)}
                                        className={`flex-none w-32 rounded-3xl p-4 border transition-all cursor-pointer relative overflow-hidden ${selected
                                            ? 'bg-primary/10 border-primary shadow-lg shadow-primary/10'
                                            : `${cardBg} ${border}`
                                            }`}
                                    >
                                        <div className="flex flex-col items-center text-center">
                                            <div className="size-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-primary/10 overflow-hidden mb-3">
                                                {member.image ? (
                                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="material-symbols-outlined text-3xl text-primary/30 flex items-center justify-center h-full">person</span>
                                                )}
                                            </div>
                                            <p className={`font-bold text-xs truncate w-full ${selected ? 'text-primary' : text}`}>{member.name}</p>
                                            <p className={`text-[10px] mt-0.5 ${subtle} truncate w-full`}>{member.role}</p>
                                            <div className="flex items-center gap-0.5 mt-2">
                                                <Star size={10} fill="#fbbf24" className="text-yellow-400" />
                                                <span className="text-[10px] font-bold">{member.rating > 0 ? member.rating : 'New'}</span>
                                            </div>
                                        </div>
                                        {selected && (
                                            <div className="absolute top-2 right-2 size-5 rounded-full bg-primary flex items-center justify-center shadow-md">
                                                <Check size={10} className="text-white" strokeWidth={4} />
                                            </div>
                                        )}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate(`/staff/${member.id}`);
                                            }}
                                            className="absolute top-2 left-2 size-6 rounded-lg bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-sm"
                                            title="View Profile & Reviews"
                                        >
                                            <Info size={14} />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* ── DATE SELECTION ── */}
                <section className="mb-8">
                    <h2 className={`font-bold text-xs uppercase tracking-widest ${subtle} mb-4`}>Select a Date</h2>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                        {DAYS.map((day) => {
                            const selected = selectedDay.full === day.full;
                            return (
                                <button
                                    key={day.full}
                                    onClick={() => setSelectedDay(day)}
                                    className={`flex-none flex flex-col items-center gap-1 py-3 px-4 rounded-2xl border transition-all active:scale-95 ${selected
                                        ? 'bg-primary border-primary shadow-lg shadow-primary/30 text-white'
                                        : `${cardBg} ${border} ${subtle}`
                                        }`}
                                >
                                    <span className={`text-[10px] font-bold uppercase ${selected ? 'text-white/70' : ''}`}>{day.label}</span>
                                    <span className={`text-xl font-black ${selected ? 'text-white' : text}`}>{day.num}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* ── TIME SELECTION ── */}
                <section className="mb-8">
                    <h2 className={`font-bold text-xs uppercase tracking-widest ${subtle} mb-4`}>Select a Time</h2>
                    <div className="grid grid-cols-4 gap-2">
                        {TIMES.map(time => {
                            const selected = selectedTime === time;
                            const booked = bookedSlots.includes(time);
                            return (
                                <button
                                    key={time}
                                    onClick={() => !booked && setSelectedTime(time)}
                                    disabled={booked}
                                    className={`py-3 rounded-xl text-xs font-bold border transition-all relative overflow-hidden ${booked
                                        ? `cursor-not-allowed ${isDark ? 'bg-zinc-900 border-zinc-800 text-zinc-700' : 'bg-gray-100 border-gray-100 text-gray-300'}`
                                        : selected
                                            ? 'bg-primary border-primary text-white shadow-md shadow-primary/30 active:scale-95'
                                            : `${cardBg} ${border} ${subtle} active:scale-95`
                                        }`}
                                >
                                    {booked ? (
                                        <span className="flex flex-col items-center gap-0.5 leading-none">
                                            <span className="line-through">{time}</span>
                                            <span className={`text-[8px] font-black uppercase tracking-widest ${isDark ? 'text-zinc-700' : 'text-gray-400'}`}>Taken</span>
                                        </span>
                                    ) : time}
                                </button>
                            );
                        })}
                    </div>
                </section>


                {/* ── PANTRY SHARING ── */}
                <section className="mb-8">
                    <div className={`${cardBg} border ${border} rounded-3xl p-5`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`size-12 rounded-2xl flex items-center justify-center ${sharePantry ? 'bg-green-500/10' : isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                                    <Share2 size={20} className={sharePantry ? 'text-green-500' : subtle} />
                                </div>
                                <div>
                                    <p className={`font-bold text-sm ${text}`}>Share Pantry Data</p>
                                    <p className={`text-xs mt-0.5 ${subtle}`}>Helps avoid product conflicts</p>
                                </div>
                            </div>
                            {/* Toggle */}
                            <button
                                onClick={() => setSharePantry(!sharePantry)}
                                className={`w-14 h-7 rounded-full p-1 transition-all duration-300 ${sharePantry ? 'bg-green-500' : isDark ? 'bg-zinc-700' : 'bg-gray-200'}`}
                            >
                                <div className={`size-5 rounded-full bg-white shadow-md transition-transform duration-300 ${sharePantry ? 'translate-x-7' : 'translate-x-0'}`} />
                            </button>
                        </div>
                        {sharePantry && (
                            <p className={`text-xs mt-3 pt-3 border-t ${border} ${subtle} leading-relaxed`}>
                                Your product list will be securely shared with <strong className={text}>{vendor.name}</strong> so they can personalize your treatment safely.
                            </p>
                        )}
                    </div>
                </section>
            </div>

            {/* Sticky Bottom CTA */}
            <div className={`fixed bottom-0 left-0 right-0 p-5 ${isDark ? 'bg-zinc-950/95' : 'bg-gray-50/95'} backdrop-blur-xl border-t ${border}`}>
                {selectedService && (
                    <div className="flex items-center justify-between mb-3 px-1">
                        <div>
                            <p className={`text-xs font-bold ${subtle}`}>{selectedService.name}</p>
                            <p className={`text-[10px] ${subtle}`}>{selectedDay.label} {selectedTime ? `• ${selectedTime}` : '— pick a time'}</p>
                        </div>
                        <p className="font-black text-lg text-primary">${selectedService.price}</p>
                    </div>
                )}
                <button
                    onClick={handleBook}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl font-black text-white bg-primary shadow-xl shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending Request...
                        </>
                    ) : (
                        <>
                            <Calendar size={18} />
                            {selectedService ? 'Request Appointment' : 'Select a Service to Book'}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
