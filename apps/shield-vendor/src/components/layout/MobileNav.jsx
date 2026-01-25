import React from 'react';
import { NavLink } from 'react-router-dom';

export default function MobileNav() {
    return (
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800 px-6 py-3 pb-8 z-50">
            <div className="flex items-center justify-between max-w-md mx-auto">
                <NavItem to="/" icon="home" label="Home" />
                <NavItem to="/inventory" icon="inventory_2" label="Inventory" />
                <NavItem to="/bookings" icon="calendar_month" label="Bookings" />
                <NavItem to="/redeem" icon="loyalty" label="Redeem" />
                <NavItem to="/analytics" icon="analytics" label="Analytics" />
            </div>
        </nav>
    );
}

const NavItem = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`
        }
    >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        <span className="text-[10px] font-bold uppercase tracking-wide">{label}</span>
    </NavLink>
);
