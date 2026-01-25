import { Home, ShoppingBag, Scan, Calendar, Recycle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="fixed bottom-6 left-6 right-6 h-16 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl flex justify-around items-center shadow-2xl shadow-blue-500/10 z-50">
            <NavItem to="/" icon={Home} label="Home" />
            <NavItem to="/pantry" icon={ShoppingBag} label="Pantry" />
            <NavItem to="/scan" icon={Scan} label="Scan" />
            <NavItem to="/scheduler" icon={Calendar} label="Routine" />
            <NavItem to="/recycling" icon={Recycle} label="Recycle" />
        </nav>
    );
}

function NavItem({ to, icon: Icon, label }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `relative flex flex-col items-center justify-center w-full h-full transition-all duration-300 group ${isActive ? 'text-blue-400 scale-110' : 'text-gray-500 hover:text-gray-300'
                }`
            }
        >
            {({ isActive }) => (
                <>
                    {isActive && (
                        <div className="absolute -top-3 w-8 h-8 bg-blue-500/20 blur-xl rounded-full animate-pulse" />
                    )}
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className="relative z-10 transition-transform group-active:scale-95" />
                    <span className="text-[10px] font-medium mt-1 relative z-10 opacity-80">{label}</span>
                </>
            )}
        </NavLink>
    );
}
