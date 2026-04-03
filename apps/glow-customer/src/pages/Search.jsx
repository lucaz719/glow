import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../services/MockDB';
import { useTheme } from '../context/ThemeContext';
import { MapPin, Star, Clock, ChevronLeft, SlidersHorizontal, Search as SearchIcon } from 'lucide-react';

const CATEGORIES = ['All', 'Facial', 'Hair', 'Nails', 'Massage', 'Glow'];

const SALON_IMAGES = [
    'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503951914290-934c20301876?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560066984-138daaa5a4ec?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop',
];

export default function Search() {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [focused, setFocused] = useState(false);

    useEffect(() => {
        const load = async () => {
            const data = await MockDB.getSalons();
            setVendors(data);
            setLoading(false);
        };
        load();
    }, []);

    const filtered = vendors.filter(v =>
        v.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.area?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.location?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const bg = isDark ? 'bg-zinc-950' : 'bg-gray-50';
    const cardBg = isDark ? 'bg-zinc-900' : 'bg-white';
    const text = isDark ? 'text-white' : 'text-slate-900';
    const subtle = isDark ? 'text-zinc-400' : 'text-slate-500';

    return (
        <div className={`min-h-screen ${bg} ${text} pb-24`}>
            {/* Sticky Header */}
            <div className={`sticky top-0 z-50 ${isDark ? 'bg-zinc-950/95' : 'bg-gray-50/95'} backdrop-blur-xl px-5 pt-5 pb-4 border-b ${isDark ? 'border-white/5' : 'border-black/5'}`}>
                <div className="flex items-center gap-3 mb-4">
                    <button onClick={() => navigate(-1)} className={`size-10 flex items-center justify-center rounded-full ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-white text-slate-600'} shadow-sm active:scale-95 transition-all`}>
                        <ChevronLeft size={20} />
                    </button>
                    <div className="flex-1">
                        <h1 className={`text-xs font-bold uppercase tracking-widest ${subtle}`}>Discover</h1>
                        <p className={`font-bold text-lg leading-tight ${text}`}>Find a Salon Near You</p>
                    </div>
                    <button className={`size-10 flex items-center justify-center rounded-full ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-white text-slate-600'} shadow-sm active:scale-95 transition-all`}>
                        <SlidersHorizontal size={18} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className={`flex items-center gap-3 rounded-2xl px-4 h-12 ${isDark ? 'bg-zinc-800' : 'bg-white'} shadow-sm border ${focused ? 'border-primary' : isDark ? 'border-white/5' : 'border-black/5'} transition-all`}>
                    <SearchIcon size={18} className="text-primary shrink-0" />
                    <input
                        type="text"
                        placeholder="Search by salon name or area..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        className={`flex-1 bg-transparent text-sm font-medium placeholder:text-zinc-400 outline-none ${text}`}
                        autoFocus
                    />
                    {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="text-zinc-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                    )}
                </div>

                {/* Category Chips */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-0.5">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${activeCategory === cat
                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                : isDark ? 'bg-zinc-800 text-zinc-400 border border-white/5' : 'bg-white text-slate-500 border border-black/5 shadow-sm'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-5 pt-6 space-y-8">

                {/* Featured / Hero Salons */}
                {!searchQuery && (
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className={`font-bold text-base ${text}`}>✨ Featured Salons</h2>
                            <button className="text-xs font-bold text-primary">See All</button>
                        </div>
                        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                            {loading
                                ? [1, 2].map(i => <FeaturedSkeletonCard key={i} isDark={isDark} />)
                                : filtered.slice(0, 3).map((vendor, i) => (
                                    <FeaturedCard
                                        key={vendor.id}
                                        vendor={vendor}
                                        image={SALON_IMAGES[i % SALON_IMAGES.length]}
                                        onClick={() => navigate('/booking', { state: { vendor } })}
                                        isDark={isDark}
                                    />
                                ))
                            }
                            {!loading && filtered.length === 0 && (
                                <p className={`text-sm italic ${subtle}`}>No featured salons yet.</p>
                            )}
                        </div>
                    </section>
                )}

                {/* All Salons */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className={`font-bold text-base ${text}`}>
                            {searchQuery ? `Results for "${searchQuery}"` : '📍 Salons Near You'}
                        </h2>
                        <span className={`text-[11px] font-bold ${subtle}`}>{filtered.length} found</span>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => <ListSkeletonCard key={i} isDark={isDark} />)}
                        </div>
                    ) : filtered.length > 0 ? (
                        <div className="space-y-4">
                            {filtered.map((vendor, i) => (
                                <SalonListCard
                                    key={vendor.id}
                                    vendor={vendor}
                                    image={SALON_IMAGES[i % SALON_IMAGES.length]}
                                    onClick={() => navigate('/booking', { state: { vendor } })}
                                    isDark={isDark}
                                    cardBg={cardBg}
                                    subtle={subtle}
                                    text={text}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className={`flex flex-col items-center justify-center py-16 rounded-3xl ${isDark ? 'bg-zinc-900/50' : 'bg-white'} border ${isDark ? 'border-white/5' : 'border-black/5'}`}>
                            <span className="material-symbols-outlined text-5xl text-primary/30 mb-4">search_off</span>
                            <p className={`font-bold text-base ${text}`}>No salons found</p>
                            <p className={`text-sm mt-1 ${subtle}`}>Try a different name or area</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

function FeaturedCard({ vendor, image, onClick, isDark }) {
    return (
        <div
            onClick={onClick}
            className="flex-none w-56 rounded-3xl overflow-hidden cursor-pointer relative group shadow-xl active:scale-95 transition-all"
        >
            <div className="h-48 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${image}')` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="flex items-center gap-1 mb-1">
                    <Star size={10} fill="#fbbf24" className="text-yellow-400" />
                    <span className="text-[10px] font-bold text-yellow-400">4.9</span>
                </div>
                <h3 className="text-white font-bold text-sm leading-tight">{vendor.name}</h3>
                <p className="text-white/60 text-[10px] flex items-center gap-1 mt-1">
                    <MapPin size={9} /> {vendor.area || 'Nearby'}
                </p>
            </div>
            <div className="absolute top-3 right-3">
                <span className="bg-primary text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">Book</span>
            </div>
        </div>
    );
}

function SalonListCard({ vendor, image, onClick, isDark, cardBg, subtle, text }) {
    return (
        <div
            onClick={onClick}
            className={`${cardBg} rounded-3xl overflow-hidden shadow-sm border ${isDark ? 'border-white/5 hover:border-primary/20' : 'border-black/5 hover:border-primary/20'} transition-all active:scale-[0.98] cursor-pointer group`}
        >
            <div className="flex gap-4 p-4">
                <div
                    className="w-24 h-24 rounded-2xl bg-cover bg-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url('${image}')` }}
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                        <div className="flex items-start justify-between gap-2">
                            <h3 className={`font-bold text-sm leading-tight ${text}`}>{vendor.name}</h3>
                            <div className="flex items-center gap-0.5 shrink-0">
                                <Star size={10} fill="#fbbf24" className="text-yellow-400" />
                                <span className="text-[10px] font-bold text-yellow-500">4.9</span>
                            </div>
                        </div>
                        <p className={`text-[11px] mt-1 flex items-center gap-1 ${subtle}`}>
                            <MapPin size={10} /> {vendor.area || 'Nearby'}
                        </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                        <div className={`flex items-center gap-1 text-[10px] ${subtle}`}>
                            <Clock size={10} /> Open Now
                        </div>
                        <div className="flex gap-1 flex-wrap justify-end">
                            {['Facial', 'Glow', 'Skin'].slice(0, 2).map(tag => (
                                <span key={tag} className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${isDark ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'}`}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className={`px-4 pb-4`}>
                <div className={`flex items-center justify-between px-4 py-2.5 rounded-xl ${isDark ? 'bg-zinc-800' : 'bg-gray-50'}`}>
                    <span className={`text-[11px] font-bold ${subtle}`}>Services from</span>
                    <span className="text-sm font-black text-primary">$25+</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest text-primary/80`}>View &amp; Book →</span>
                </div>
            </div>
        </div>
    );
}

function FeaturedSkeletonCard({ isDark }) {
    return <div className={`flex-none w-56 h-48 rounded-3xl ${isDark ? 'bg-zinc-800' : 'bg-gray-200'} animate-pulse`} />;
}

function ListSkeletonCard({ isDark }) {
    return (
        <div className={`rounded-3xl p-4 flex gap-4 ${isDark ? 'bg-zinc-900' : 'bg-white'} border ${isDark ? 'border-white/5' : 'border-black/5'}`}>
            <div className={`w-24 h-24 rounded-2xl ${isDark ? 'bg-zinc-800' : 'bg-gray-200'} animate-pulse shrink-0`} />
            <div className="flex-1 space-y-2 py-2">
                <div className={`h-4 rounded-full w-3/4 ${isDark ? 'bg-zinc-800' : 'bg-gray-200'} animate-pulse`} />
                <div className={`h-3 rounded-full w-1/2 ${isDark ? 'bg-zinc-800' : 'bg-gray-200'} animate-pulse`} />
                <div className={`h-3 rounded-full w-1/3 ${isDark ? 'bg-zinc-800' : 'bg-gray-200'} animate-pulse`} />
            </div>
        </div>
    );
}
