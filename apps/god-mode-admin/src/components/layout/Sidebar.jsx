import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export default function Sidebar() {
    const { isDark, toggleTheme } = useTheme();

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${isActive
            ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(41,153,163,0.2)]'
            : 'text-gray-500 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
        }`;

    return (
        <div className="hidden md:flex fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-black border-r border-gray-200 dark:border-[#2a1b1b] p-6 flex-col z-50 transition-colors duration-300 overflow-y-auto hide-scrollbar">
            {/* Logo */}
            <div className="flex items-center justify-between mb-10 px-2 mt-2">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full border-2 border-primary flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(41,153,163,0.5)]">
                        <span className="material-symbols-outlined text-primary">visibility</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-[0.2em] font-mono">GOD MODE</h1>
                        <p className="text-[9px] text-primary font-mono tracking-widest uppercase flex items-center gap-1">
                            <span className="w-1 h-1 bg-primary rounded-full animate-ping" /> Live Oversight
                        </p>
                    </div>
                </div>
                {/* Theme Toggle */}
                <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">{isDark ? 'light_mode' : 'dark_mode'}</span>
                </button>
            </div>

            {/* Navigation */}
            <nav className="space-y-2 flex-1 font-mono text-sm">
                <p className="text-[10px] font-bold text-primary/50 px-4 mb-4 uppercase tracking-wider border-b border-primary/10 pb-2">Surveillance</p>
                <NavLink to="/" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">dashboard</span>
                    <span>Control Center</span>
                </NavLink>
                <NavLink to="/vendors" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">group</span>
                    <span>Vendor Net</span>
                </NavLink>

                <p className="text-[10px] font-bold text-primary/50 px-4 mt-8 mb-4 uppercase tracking-wider border-b border-primary/10 pb-2">Enforcement</p>
                <NavLink to="/moderation" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">gavel</span>
                    <span>Mod Queue</span>
                </NavLink>
                <NavLink to="/forensics" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">plagiarism</span>
                    <span>Forensics</span>
                </NavLink>

                <p className="text-[10px] font-bold text-primary/50 px-4 mt-8 mb-4 uppercase tracking-wider border-b border-primary/10 pb-2">Intelligence</p>
                <NavLink to="/finance" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">payments</span>
                    <span>Finance</span>
                </NavLink>
                <NavLink to="/gemini" className={linkClass}>
                    <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                    <span>Gemini Core</span>
                </NavLink>
            </nav>

            {/* System Status */}
            <div className="mt-auto border-t border-primary/20 pt-4">
                <div className="font-mono text-xs space-y-2 text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                        <span>CPU Load</span>
                        <span className="text-primary">12%</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Network</span>
                        <span className="text-green-500">SECURE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
