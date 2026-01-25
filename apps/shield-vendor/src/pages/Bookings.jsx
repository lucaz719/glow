import React from 'react';

export default function Bookings() {
    return (
        <div className="flex-1 p-8 bg-background-dark min-h-screen text-white ml-64 overflow-x-hidden">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <p className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Clinic Operations</p>
                    <h1 className="font-display text-4xl font-bold tracking-tight">Salon Bookings</h1>
                </div>
                <div className="flex gap-4">
                    <button className="bg-white/5 border border-white/10 px-6 py-4 rounded-full flex items-center gap-2 hover:bg-white/10 transition-all font-bold text-[10px] uppercase tracking-widest text-zinc-400">
                        <span className="material-symbols-outlined text-lg">calendar_today</span> Today
                    </button>
                    <button className="group relative flex items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary text-white transition-all hover:scale-[1.02] shadow-lg shadow-primary/25">
                        <span className="relative z-10 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                            <span className="material-symbols-outlined text-xl">schedule</span>
                            Manage Slots
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </button>
                </div>
            </header>

            {/* Mobile Agenda View */}
            <div className="md:hidden space-y-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-xl">Today's Agenda</h3>
                    <span className="text-xs font-bold text-zinc-500">Oct 24</span>
                </div>
                <MobileAppointmentCard
                    time="10:00 AM"
                    client="Jessica Williams"
                    service="Hydrafacial Deluxe"
                    status="Confirmed"
                />
                <MobileAppointmentCard
                    time="11:30 AM"
                    client="Mark Stevens"
                    service="Chemical Peel"
                    status="Checked In"
                    active
                />
                <MobileAppointmentCard
                    time="02:00 PM"
                    client="Sarah Connor"
                    service="Consultation"
                    status="Pending"
                />
            </div>

            {/* Desktop View */}
            <div className="hidden md:grid grid-cols-12 gap-8">
                {/* Calendar Sidebar */}
                <div className="col-span-4 space-y-8">
                    <div className="glass-card border-white/5 rounded-[2rem] p-8 shadow-2xl">
                        <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2 text-gold">
                            <span className="material-symbols-outlined text-primary">event_available</span> Availability
                        </h3>
                        <div className="grid grid-cols-7 gap-2 text-center text-[9px] text-zinc-500 font-black uppercase mb-6 tracking-widest">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d}>{d}</div>)}
                        </div>
                        <div className="grid grid-cols-7 gap-2 text-center text-xs">
                            {Array.from({ length: 31 }).map((_, i) => (
                                <div key={i} className={`h-10 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-300 font-bold ${i === 20 ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' : 'text-zinc-500 hover:bg-white/5 hover:text-white'}`}>
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card border-white/5 rounded-[2rem] p-8 shadow-2xl">
                        <h3 className="font-display font-bold text-lg mb-8 text-gold">Practitioners</h3>
                        <div className="space-y-6">
                            <ShiftCard name="Sarah Jenkins" role="Master Aesthetician" status="On Duty" color="bg-emerald-500" />
                            <ShiftCard name="Michael Ross" role="Medical Facialist" status="Fully Booked" color="bg-primary" />
                        </div>
                    </div>
                </div>

                {/* Timeline View */}
                <div className="col-span-8 flex flex-col gap-6">
                    <div className="flex items-center gap-4 mb-2">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <h3 className="font-display font-bold text-xl">Live Timeline</h3>
                    </div>

                    <AppointmentCard
                        time="10:00 AM"
                        client="Jessica Williams"
                        guest="Ref: #JD-882"
                        service="Hydrafacial Deluxe"
                        duration="60 min session"
                        practitioner="Sarah J."
                    />
                    <AppointmentCard
                        time="11:30 AM"
                        client="Mark Stevens"
                        guest="V.I.P Member"
                        service="Deep Sea Chemical Peel"
                        duration="45 min session"
                        practitioner="Michael R."
                    />
                </div>
            </div>
        </div>
    );
}

const ShiftCard = ({ name, role, status, color }) => (
    <div className="flex items-center justify-between group">
        <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full border border-gold/10 p-0.5 overflow-hidden">
                <div className="w-full h-full rounded-full bg-zinc-800 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCgRhEXjnRlEVNCcMQqYowypYz-0pZ8dUeaXgqmEwDPR7onwYbJk3cWQmiDgzellNITg5K4vs8_HHPgIjp5Rb_Em8UEKPU44OVXkmyiG55Ih1Nluag_yOknszY9dvYPO14XNz7126CA4kj6J7p1m_qY17k4CAQCgHinywCMsjFgDCoqzE_Rq9dt2qbk0ly8DYgDc5qzy99Y_3BldWP2rgHLyJOwmOoXhICbVxU9HV55b8VyZeWvqvdQDcKPrI991FUOrhCc7foaPT4a")' }} />
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background-dark ${color}`} />
            </div>
            <div>
                <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">{name}</p>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{role}</p>
            </div>
        </div>
        <div className="flex flex-col items-end">
            <span className="text-[9px] font-black text-zinc-600 uppercase tracking-tighter">{status}</span>
        </div>
    </div>
);

const AppointmentCard = ({ time, client, guest, service, duration, practitioner }) => (
    <div className="bg-zinc-900/40 border border-white/5 rounded-[2rem] p-8 flex items-center justify-between group hover:border-primary/20 hover:bg-primary/[0.02] transition-all duration-500 cursor-pointer shadow-xl hover:shadow-primary/5">
        <div className="flex items-center gap-8">
            <div className="flex flex-col items-center min-w-[100px]">
                <span className="material-symbols-outlined text-primary text-3xl mb-2">schedule</span>
                <span className="font-display font-bold text-lg text-white">{time}</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{duration}</span>
            </div>
            <div className="w-px h-16 bg-white/5" />
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display font-bold text-2xl text-white">{client}</h4>
                    <span className="text-[9px] px-2 py-0.5 rounded-full border border-gold/20 text-gold uppercase font-black">{guest}</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                        <span className="material-symbols-outlined text-primary text-sm">spa</span>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{service}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-500">
                        <span className="material-symbols-outlined text-sm">person</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">{practitioner}</span>
                    </div>
                </div>
            </div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
            <button className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all">
                <span className="material-symbols-outlined">edit</span>
            </button>
            <button className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all">
                <span className="material-symbols-outlined">more_vert</span>
            </button>
        </div>
    </div>
);

const MobileAppointmentCard = ({ time, client, service, status, active }) => (
    <div className={`p-5 rounded-2xl flex items-center justify-between ${active ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-zinc-900/40 border border-white/5'}`}>
        <div className="flex items-center gap-4">
            <div className={`flex flex-col items-center justify-center size-12 rounded-xl ${active ? 'bg-white/20' : 'bg-zinc-800'}`}>
                <span className="font-bold text-sm">{time.split(' ')[0]}</span>
                <span className="text-[9px] uppercase font-bold opacity-70">{time.split(' ')[1]}</span>
            </div>
            <div>
                <h4 className="font-display font-bold text-base leading-tight">{client}</h4>
                <p className={`text-xs ${active ? 'text-white/80' : 'text-zinc-500'}`}>{service}</p>
            </div>
        </div>
        <div className={`size-3 rounded-full ${status === 'Checked In' ? 'bg-emerald-400' : 'bg-zinc-600'}`}></div>
    </div>
);
