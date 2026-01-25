import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Search() {
    const [activeTab, setActiveTab] = useState('All');

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#191013] dark:text-gray-100 pb-20">
            {/* Search Header */}
            <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-4 border-b border-primary/10">
                <div className="flex items-center gap-3 mb-4">
                    <Link to="/" className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-rose-soft transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
                    </Link>
                    <div className="relative flex-1">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Search products, salons, pantry..."
                            className="w-full h-12 rounded-xl bg-white dark:bg-zinc-800 border-none pl-10 pr-4 focus:ring-2 focus:ring-primary shadow-sm text-sm"
                            autoFocus
                        />
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {['All', 'Pantry', 'Salons', 'Products'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${activeTab === tab
                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-white dark:bg-zinc-800 border border-black/5 dark:border-white/10 text-gray-500'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-md mx-auto p-4 space-y-6">
                {/* Recent Searches */}
                <section>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-display text-sm font-bold text-gray-500 uppercase tracking-widest">Recent</h3>
                        <button className="text-xs font-bold text-primary">Clear</button>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-black/5 divide-y divide-gray-100 dark:divide-white/5">
                        <SearchItem text="Vitamin C Serum" type="history" />
                        <SearchItem text="Radiant Glow Spa" type="history" />
                        <SearchItem text="Expired products" type="history" />
                    </div>
                </section>

                {/* Trending */}
                <section>
                    <h3 className="font-display text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Trending Now</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/10 flex flex-col gap-2 cursor-pointer hover:bg-primary/20 transition-colors">
                            <span className="material-symbols-outlined text-primary">trending_up</span>
                            <span className="text-sm font-bold">Summer Skincare</span>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-[#E0B46D]/10 to-[#E0B46D]/5 rounded-xl border border-[#E0B46D]/10 flex flex-col gap-2 cursor-pointer hover:bg-[#E0B46D]/20 transition-colors">
                            <span className="material-symbols-outlined text-[#E0B46D]">spa</span>
                            <span className="text-sm font-bold">HydraFacials</span>
                        </div>
                    </div>
                </section>

                {/* Suggested Results (Mock) */}
                <section>
                    <h3 className="font-display text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Suggested</h3>
                    <div className="space-y-3">
                        <ResultCard
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCcym1SQzjNAY_9Ja4rnnmpEDApb30XyIfc9qB3sMe0df-R1YO87XyPHr9v0Aw3FrKlPLpIycd0BVptI9eM_jnUDR3UzH6etJ7cMz--QeudBthyqOsVFU_vOd_v3trnodgbTSYXoi8uFiQjDWW7k2n6qhbGDXFSEQXCLGtXnF20lKo1Es3LBGFmkFLEqmwlf_q4eDjOEvuhElGfeuniQ3aCP8G8SRK8t1R9q1fABN1B-aH5OF7zrVKm5R-SiykfJlr5ikc3iQTsNUbK"
                            title="Hydration Serum"
                            subtitle="In Your Pantry • Expiring Soon"
                            type="Pantry"
                        />
                        <ResultCard
                            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAVsCwERcRHx9WJf01WCZ6aJ2cIQq-M4eHv6Jh36HK93WFhTmDH9pgvOKadOqzdrmgp5fUrGP8C2R0P8DcVbpsUP4w6GoINErCW0Cyw59uRKv6hZFRpLuJbHM6nFUPidqBoXs1X6ieD7sH7mRQHBr8VcBWsLAq054c2SpRXokMkzwVNw03rUENDtQjXTrvqNtyDO91sDH-_Wg33KRzVfZUbEFcDN4kVWXIknlU1xkFekax1fhbvd3lxc2V9C_wmQ0eVoZ8I3PUlQ-ao"
                            title="Radiant Glow Spa"
                            subtitle="Salon • 0.8 miles away"
                            type="Salon"
                            rating="4.9"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

const SearchItem = ({ text, type }) => (
    <div className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer transition-colors">
        <span className="material-symbols-outlined text-gray-400 text-lg">{type}</span>
        <span className="text-sm font-medium flex-1">{text}</span>
        <span className="material-symbols-outlined text-gray-300 text-lg -rotate-45">arrow_upward</span>
    </div>
);

const ResultCard = ({ image, title, subtitle, type, rating }) => (
    <div className="flex items-center gap-4 bg-white dark:bg-card-dark p-3 rounded-xl border border-black/5 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="size-14 rounded-lg bg-gray-100 flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }}></div>
        <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm truncate">{title}</h4>
            <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${type === 'Pantry' ? 'bg-primary/10 text-primary' : 'bg-[#E0B46D]/10 text-[#E0B46D]'}`}>{type}</span>
                <p className="text-xs text-gray-500 truncate">{subtitle}</p>
            </div>
        </div>
        {rating && (
            <div className="flex items-center gap-0.5 text-[#E0B46D]">
                <span className="text-xs font-bold">{rating}</span>
                <span className="material-symbols-outlined text-sm fill-1">star</span>
            </div>
        )}
    </div>
);
