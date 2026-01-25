import React from 'react';
import { NavLink } from 'react-router-dom';

export default function MobileAdminNav() {
    return (
        <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-surface/90 backdrop-blur-xl border border-white/10 rounded-2xl h-16 flex items-center justify-around px-4 shadow-2xl z-50">
            <NavItem to="/" icon="dashboard" label="Overview" />
            <NavItem to="/moderation" icon="gavel" label="Mod Queue" />

            <div className="relative -top-6">
                <div className="size-14 bg-primary text-background-dark rounded-full flex items-center justify-center shadow-lg shadow-primary/30 border-4 border-background-dark animate-pulse">
                    <span className="material-symbols-outlined font-bold text-2xl">bolt</span>
                </div>
            </div>

            <NavItem to="/forensics" icon="plagiarism" label="Forensics" />
            <NavItem to="/finance" icon="payments" label="Finance" />
        </nav>
    );
}

const NavItem = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 ${isActive ? 'text-primary' : 'text-slate-500'}`
        }
    >
        <span className="material-symbols-outlined">{icon}</span>
        <span className="text-[10px] uppercase font-bold tracking-wide">{label}</span>
    </NavLink>
);
