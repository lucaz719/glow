import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const navigation = [
    { name: 'Dashboard', to: '/', icon: 'dashboard' },
    { name: 'Profile', to: '/profile', icon: 'person' },
    { name: 'Inventory', to: '/inventory', icon: 'package_2' },
    { name: 'Vouchers', to: '/vouchers', icon: 'confirmation_number' },
    { name: 'Analytics', to: '/analytics', icon: 'monitoring' },
];

const salonNavigation = [
    { name: 'Bookings', to: '/bookings', icon: 'calendar_today' },
    { name: 'Staff', to: '/staff', icon: 'groups' },
    { name: 'Refills', to: '/refills', icon: 'cycle' },
    { name: 'Product Custody', to: '/custody', icon: 'inventory' },
];

export default function Sidebar({ onLogout, vendor }) {
    const { isDark, toggleTheme } = useTheme();

    return (
        <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-background-dark border-r border-gray-200 dark:border-white/5 z-50 p-6 flex-col transition-colors duration-300 overflow-y-auto no-scrollbar">
            <div className="flex flex-col items-center gap-2 mb-12 px-2">
                <div className="relative group">
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-full border border-gold/20 glass-card">
                        <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'wght' 100" }}>
                            shield_with_heart
                        </span>
                    </div>
                </div>
                <div className="text-center">
                    <h1 className="font-display font-bold text-xl tracking-[0.2em] text-slate-900 dark:text-white uppercase flex items-center gap-1 justify-center">
                        Glow<span className="shimmer-text">-</span>Shield
                    </h1>
                    <p className="text-[10px] text-gold tracking-[0.3em] font-sans uppercase font-semibold">Vendor Console</p>
                </div>
            </div>

            <nav className="flex-1 space-y-10">
                <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 font-bold mb-6 px-2">Marketplace</p>
                    <div className="space-y-2">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-500 group relative overflow-hidden ${isActive
                                        ? 'text-primary dark:text-white'
                                        : 'text-gray-500 hover:text-slate-900 dark:hover:text-white'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <div className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl" />
                                        )}
                                        <span className={`material-symbols-outlined transition-all duration-300 z-10 ${isActive ? 'text-primary scale-110' : 'group-hover:text-primary'}`}>
                                            {item.icon}
                                        </span>
                                        <span className="font-medium tracking-wide z-10">{item.name}</span>
                                        {isActive && (
                                            <div className="absolute right-0 top-1/4 bottom-1/4 w-1 bg-primary rounded-l-full" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 font-bold mb-6 px-2">Salon Services</p>
                    <div className="space-y-2">
                        {salonNavigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-500 group relative overflow-hidden ${isActive
                                        ? 'text-gold dark:text-white'
                                        : 'text-gray-500 hover:text-slate-900 dark:hover:text-white'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <div className="absolute inset-0 bg-gold/10 border border-gold/20 rounded-xl" />
                                        )}
                                        <span className={`material-symbols-outlined transition-all duration-300 z-10 ${isActive ? 'text-gold scale-110' : 'group-hover:text-gold'}`}>
                                            {item.icon}
                                        </span>
                                        <span className="font-medium tracking-wide z-10">{item.name}</span>
                                        {isActive && (
                                            <div className="absolute right-0 top-1/4 bottom-1/4 w-1 bg-gold rounded-l-full" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="mt-auto space-y-4">

                {/* Theme Toggle */}
                <button onClick={toggleTheme} className="flex w-full items-center justify-between px-4 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors group">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 group-hover:text-primary">Theme</span>
                    <span className="material-symbols-outlined text-sm text-slate-500 dark:text-slate-400 group-hover:text-primary">{isDark ? 'dark_mode' : 'light_mode'}</span>
                </button>

                <NavLink to="/profile" className="p-5 rounded-2xl glass-card border-gold/10 relative overflow-hidden group hover:border-gold/30 transition-all block text-left">
                    <div className="flex items-center gap-3 relative z-10">
                        <div className="w-10 h-10 rounded-full border border-gold/30 p-0.5 shrink-0">
                            <div className="w-full h-full rounded-full bg-cover bg-center bg-gray-900"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCgRhEXjnRlEVNCcMQqYowypYz-0pZ8dUeaXgqmEwDPR7onwYbJk3cWQmiDgzellNITg5K4vs8_HHPgIjp5Rb_Em8UEKPU44OVXkmyiG55Ih1Nluag_yOknszY9dvYPO14XNz7126CA4kj6J7p1m_qY17k4CAQCgHinywCMsjFgDCoqzE_Rq9dt2qbk0ly8DYgDc5qzy99Y_3BldWP2rgHLyJOwmOoXhICbVxU9HV55b8VyZeWvqvdQDcKPrI991FUOrhCc7foaPT4a")' }}
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-display font-bold text-slate-900 dark:text-white tracking-wide truncate">{vendor?.name || 'GlowLabs Pro'}</p>
                            <p className="text-[9px] text-gold uppercase font-bold tracking-[0.2em] flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px] fill-1">verified</span> Platinum
                            </p>
                        </div>
                    </div>
                </NavLink>

                <button onClick={onLogout} className="flex w-full items-center justify-between px-4 text-gray-500 hover:text-red-400 transition-colors text-xs font-bold uppercase tracking-widest">
                    <span>Logout</span>
                    <span className="material-symbols-outlined text-sm">logout</span>
                </button>
            </div>
        </aside>
    );
}
