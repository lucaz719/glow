import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { MapPin, Calendar, Clock, Star, Filter, Share2, Check, Scissors, Sparkles } from 'lucide-react';

const salons = [
    {
        id: 1,
        name: 'Glow Labs: Men\'s Refining',
        type: 'men',
        rating: 4.9,
        distance: '0.8 mi',
        image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2674&auto=format&fit=crop',
        services: ['Beard Sculpt', 'Acne Extraction', 'Hydra-Cleanse']
    },
    {
        id: 2,
        name: 'Lumina Aesthetic Spa',
        type: 'women',
        rating: 5.0,
        distance: '1.2 mi',
        image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2636&auto=format&fit=crop',
        services: ['Bridal Glow', 'Korean Glass Facial', 'LED Therapy']
    },
    {
        id: 3,
        name: 'The Barber\'s Den',
        type: 'men',
        rating: 4.7,
        distance: '2.5 mi',
        image: 'https://images.unsplash.com/photo-1503951914290-934c20301876?q=80&w=2673&auto=format&fit=crop',
        services: ['Classic Shave', 'Scalp Treatment']
    },
];

export default function Booking() {
    const { theme } = useTheme();
    const [filter, setFilter] = useState('all'); // all, men, women
    const [selectedSalon, setSelectedSalon] = useState(null);
    const [sharePantry, setSharePantry] = useState(true);
    const [bookingStage, setBookingStage] = useState('list'); // list, details, success

    const filteredSalons = salons.filter(s => filter === 'all' || s.type === filter);

    const handleBook = () => {
        setBookingStage('success');
        // Simulate API call sharing data
        console.log(`Booking confirmed at ${selectedSalon.name}. Data Shared: ${sharePantry}`);
    };

    if (bookingStage === 'success') {
        return (
            <div className={`min-h-screen p-6 flex flex-col items-center justify-center text-center ${theme.colors.background} ${theme.colors.text}`}>
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 animate-bounce ${theme.id === 'noir' ? 'bg-orange-500 text-black' : 'bg-pink-500 text-white'}`}>
                    <Check size={48} />
                </div>
                <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-400 mb-8">Your appointment is set for Tomorrow at 10:00 AM.</p>

                {sharePantry && (
                    <div className="bg-gray-800/50 p-4 rounded-xl border border-dashed border-gray-700 max-w-xs mx-auto mb-8">
                        <div className="flex items-center gap-2 justify-center text-sm font-medium mb-1 text-green-400">
                            <Share2 size={14} /> Pantry Data Shared
                        </div>
                        <p className="text-xs text-gray-500">The aesthetician has received your product list to avoid conflicts.</p>
                    </div>
                )}

                <button
                    onClick={() => { setSelectedSalon(null); setBookingStage('list'); }}
                    className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg ${theme.colors.primary}`}
                >
                    Back to Map
                </button>
            </div>
        );
    }

    return (
        <div className={`min-h-screen pb-24 relative ${theme.colors.background} ${theme.colors.text}`}>
            {/* Header / Map Placeholder */}
            <div className="h-64 relative bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover filter invert" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />

                <div className="absolute bottom-6 left-6 right-6">
                    <h1 className="text-3xl font-bold mb-1">Find a Pro</h1>
                    <p className="text-gray-400 text-sm">Certified treatment centers nearby.</p>
                </div>
            </div>

            <div className="p-6 -mt-4 relative z-10 rounded-t-3xl bg-inherit border-t border-white/5">
                {/* Filters */}
                <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filter === 'all' ? theme.colors.primary + ' border-transparent' : 'bg-gray-900 border-gray-800 text-gray-400'}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('men')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filter === 'men' ? theme.colors.primary + ' border-transparent' : 'bg-gray-900 border-gray-800 text-gray-400'}`}
                    >
                        <Scissors size={14} /> Men's
                    </button>
                    <button
                        onClick={() => setFilter('women')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filter === 'women' ? theme.colors.primary + ' border-transparent' : 'bg-gray-900 border-gray-800 text-gray-400'}`}
                    >
                        <Sparkles size={14} /> Women's
                    </button>
                </div>

                {/* Salon List */}
                <div className="space-y-4">
                    {filteredSalons.map(salon => (
                        <div
                            key={salon.id}
                            onClick={() => { setSelectedSalon(salon); setBookingStage('details'); }}
                            className="bg-gray-900/50 border border-gray-800 rounded-2xl p-4 flex gap-4 cursor-pointer hover:border-gray-600 transition-all"
                        >
                            <img src={salon.image} alt={salon.name} className="w-20 h-20 rounded-xl object-cover" />
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-lg leading-tight">{salon.name}</h3>
                                    <span className="flex items-center gap-1 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-1.5 py-0.5 rounded">
                                        <Star size={10} fill="currentColor" /> {salon.rating}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
                                    <MapPin size={10} /> {salon.distance} • {salon.type === 'men' ? "Men's Grooming" : "Spa & Wellness"}
                                </p>
                                <div className="flex flex-wrap gap-1">
                                    {salon.services.slice(0, 2).map((s, i) => (
                                        <span key={i} className={`text-[10px] px-2 py-1 rounded bg-gray-800 ${theme.colors.accent}`}>
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Booking Modal */}
            {selectedSalon && bookingStage === 'details' && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
                    <div className="w-full max-w-md bg-gray-900 border-t border-gray-800 rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300">
                        <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6" />

                        <h2 className="text-2xl font-bold mb-2">{selectedSalon.name}</h2>
                        <p className="text-gray-400 text-sm mb-6">Select a time for your appointment.</p>

                        <div className="grid grid-cols-3 gap-2 mb-6">
                            {['10:00 AM', '1:00 PM', '4:30 PM'].map((time, i) => (
                                <button key={i} className={`py-3 rounded-xl border text-sm font-medium ${i === 0 ? theme.colors.border + ' ' + theme.colors.text : 'border-gray-800 text-gray-500'}`}>
                                    {time}
                                </button>
                            ))}
                        </div>

                        {/* Pantry Sharing Toggle */}
                        <div className="bg-black/40 rounded-xl p-4 mb-6 border border-gray-800">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <div className={`p-2 rounded-lg ${theme.id === 'noir' ? 'bg-orange-500/20 text-orange-500' : 'bg-pink-500/20 text-pink-500'}`}>
                                        <Share2 size={18} />
                                    </div>
                                    <span className="font-bold text-sm">Share Pantry Data</span>
                                </div>
                                <div
                                    onClick={() => setSharePantry(!sharePantry)}
                                    className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${sharePantry ? 'bg-green-500' : 'bg-gray-700'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${sharePantry ? 'translate-x-6' : 'translate-x-0'}`} />
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Allowing access lets {selectedSalon.name} see your current routine products (e.g., Retinol, Acids) to prevent chemical burns during treatment. <span className="text-gray-300 underline">Privacy Policy</span>
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setSelectedSalon(null)} className="flex-1 py-4 rounded-xl font-bold bg-gray-800 text-gray-400">Cancel</button>
                            <button onClick={handleBook} className={`flex-1 py-4 rounded-xl font-bold text-white shadow-lg ${theme.colors.primary}`}>
                                Confirm Booking
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
