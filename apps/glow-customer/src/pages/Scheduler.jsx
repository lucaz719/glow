import React, { useState } from 'react';
import { Sun, Moon, Check, ChevronRight, Calendar as CalendarIcon, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const routines = {
    morning: [
        { id: 1, name: 'Cleanser', product: 'Gentle Foam', completed: false, time: '8:00 AM' },
        { id: 2, name: 'Vitamin C Serum', product: 'Glow C15', completed: false, time: '8:05 AM' },
        { id: 3, name: 'Moisturizer', product: 'Daily Hydrate', completed: false, time: '8:10 AM' },
        { id: 4, name: 'Sunscreen', product: 'SPF 50 Shield', completed: false, time: '8:15 AM' },
    ],
    evening: [
        { id: 1, name: 'Oil Cleanser', product: 'Melt Away Balm', completed: false, time: '9:00 PM' },
        { id: 2, name: 'Water Cleanser', product: 'Gentle Foam', completed: false, time: '9:05 PM' },
        { id: 3, name: 'Retinol', product: 'Renew 0.5%', completed: false, time: '9:10 PM' },
        { id: 5, name: 'Night Cream', product: 'Night Repair', completed: false, time: '9:15 PM' },
    ]
};

const days = [
    { day: 'Mon', date: '12' },
    { day: 'Tue', date: '13', active: true },
    { day: 'Wed', date: '14' },
    { day: 'Thu', date: '15' },
    { day: 'Fri', date: '16' },
];

export default function Scheduler() {
    const { theme } = useTheme();
    const [mode, setMode] = useState('morning');
    const [morningSteps, setMorningSteps] = useState(routines.morning);
    const [eveningSteps, setEveningSteps] = useState(routines.evening);
    const [optimizing, setOptimizing] = useState(false);
    const [optimizationResult, setOptimizationResult] = useState(null);

    const currentSteps = mode === 'morning' ? morningSteps : eveningSteps;
    const setSteps = mode === 'morning' ? setMorningSteps : setEveningSteps;

    const toggleStep = (id) => {
        setSteps(currentSteps.map(step =>
            step.id === id ? { ...step, completed: !step.completed } : step
        ));
    };

    const handleOptimize = () => {
        setOptimizing(true);
        // Simulate Gemini Analysis
        setTimeout(() => {
            setOptimizing(false);
            setOptimizationResult({
                clashes: mode === 'evening' ? [
                    {
                        severity: 'high',
                        message: 'Retinol detected. Do not use Exfoliating Acids (AHA/BHA) tonight.',
                        action: 'Removed "Glycolic Toner" from queue.'
                    }
                ] : [],
                optimization: 'Routine optimized for maximum absorption.'
            });
        }, 2000);
    };

    const completedCount = currentSteps.filter(s => s.completed).length;
    const progress = (completedCount / currentSteps.length) * 100;
    const circumference = 2 * Math.PI * 24; // r=24

    return (
        <div className={`p-6 min-h-screen pb-24 font-sans selection:bg-blue-500/30 ${theme.colors.background} ${theme.colors.text}`}>
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient-x">
                        Routine
                    </h1>
                    <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">
                        <CalendarIcon size={14} /> Jan 13, 2026
                    </p>
                </div>

                {/* Progress Ring */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="transform -rotate-90 w-full h-full">
                        <circle
                            cx="32" cy="32" r="24"
                            stroke="currentColor" strokeWidth="4"
                            fill="transparent" className="text-gray-800"
                        />
                        <circle
                            cx="32" cy="32" r="24"
                            stroke="currentColor" strokeWidth="4"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference - (progress / 100) * circumference}
                            className={`transition-all duration-1000 ease-out ${mode === 'morning' ? 'text-orange-400' : 'text-blue-500'}`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="absolute text-xs font-bold text-gray-300">{Math.round(progress)}%</span>
                </div>
            </div>

            {/* Date Strip */}
            <div className="flex justify-between mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {days.map((d, i) => (
                    <div key={i} className={`flex flex-col items-center justify-center w-14 h-20 rounded-2xl border transition-all cursor-pointer ${d.active
                            ? (theme.id === 'noir' ? 'bg-orange-600 border-orange-500 shadow-lg shadow-orange-900/40 transform scale-105 text-white' : 'bg-pink-600 border-pink-500 shadow-lg shadow-pink-900/40 transform scale-105 text-white')
                            : 'bg-gray-900 border-gray-800 text-gray-500'
                        }`}>
                        <span className="text-xs font-medium mb-1">{d.day}</span>
                        <span className="text-lg font-bold">{d.date}</span>
                        {d.active && <div className="w-1 h-1 bg-white rounded-full mt-2" />}
                    </div>
                ))}
            </div>

            {/* Shift Toggle */}
            <div className="bg-gray-900 p-1.5 rounded-2xl flex relative mb-8 border border-gray-800">
                {/* Slotted Slider Background */}
                <div
                    className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-gray-800 shadow-sm transition-all duration-300 ease-out border border-gray-700
                    ${mode === 'morning' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}
                />

                <button
                    onClick={() => { setMode('morning'); setOptimizationResult(null); }}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors duration-300 ${mode === 'morning' ? 'text-orange-400 font-medium' : 'text-gray-500'}`}
                >
                    <Sun size={18} className={mode === 'morning' ? 'animate-spin-slow' : ''} />
                    <span>Morning</span>
                </button>
                <button
                    onClick={() => { setMode('evening'); setOptimizationResult(null); }}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors duration-300 ${mode === 'evening' ? 'text-blue-400 font-medium' : 'text-gray-500'}`}
                >
                    <Moon size={18} className={mode === 'evening' ? 'animate-pulse' : ''} />
                    <span>Evening</span>
                </button>
            </div>

            {/* AI Optimization Button */}
            {!optimizationResult && (
                <button
                    onClick={handleOptimize}
                    disabled={optimizing}
                    className={`w-full mb-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold border border-dashed transition-all ${optimizing
                            ? 'bg-gray-800 text-gray-400 border-gray-700 cursor-wait'
                            : 'bg-gray-900/50 hover:bg-gray-900 text-blue-400 border-blue-500/30'
                        }`}
                >
                    {optimizing ? (
                        <>
                            <Sparkles size={16} className="animate-spin" /> Optimizing with Gemini...
                        </>
                    ) : (
                        <>
                            <Sparkles size={16} /> AI Architect: Optimize Routine
                        </>
                    )}
                </button>
            )}

            {/* Optimization Result */}
            {optimizationResult && (
                <div className="mb-6 animate-in fade-in slide-in-from-top-4">
                    {optimizationResult.clashes.length > 0 ? (
                        <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 mb-4">
                            <div className="flex items-center gap-2 text-red-500 font-bold mb-2">
                                <AlertTriangle size={16} />
                                <span>Clash Detected</span>
                            </div>
                            {optimizationResult.clashes.map((clash, i) => (
                                <div key={i}>
                                    <p className="text-sm text-red-200 mb-2">{clash.message}</p>
                                    <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/50 p-2 rounded">
                                        <ArrowRight size={12} /> {clash.action}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-green-900/20 border border-green-500/50 rounded-xl p-4 mb-4 flex items-center gap-3">
                            <div className="bg-green-500/20 p-2 rounded-full text-green-500">
                                <Check size={16} />
                            </div>
                            <div>
                                <h3 className="font-bold text-green-400 text-sm">Routine Optimized</h3>
                                <p className="text-xs text-gray-400">Perfectly balanced for your skin.</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Steps List */}
            <div className="space-y-4">
                {currentSteps.map((step, index) => (
                    <div
                        key={step.id}
                        onClick={() => toggleStep(step.id)}
                        className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer active:scale-[0.98] ${step.completed
                                ? 'bg-gray-900/30 border-gray-800/50'
                                : 'bg-gray-900 border-gray-800 hover:border-gray-600 shadow-lg'
                            }`}
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="p-4 flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${step.completed
                                    ? 'bg-green-500 text-black scale-100 rotate-0'
                                    : 'bg-gray-800 border-2 border-gray-700 text-transparent scale-90 rotate-180'
                                }`}>
                                <Check size={16} strokeWidth={4} />
                            </div>

                            <div className="flex-1">
                                <span className={`text-xs font-mono mb-0.5 block ${step.completed ? 'text-gray-600' : 'text-gray-500'}`}>{step.time}</span>
                                <h3 className={`font-medium text-base transition-colors ${step.completed ? 'text-gray-500 line-through decoration-gray-700' : theme.colors.text}`}>
                                    {step.name}
                                </h3>
                                <p className={`text-xs transition-colors ${step.completed ? 'text-gray-600' : 'text-blue-400'}`}>{step.product}</p>
                            </div>

                            <ChevronRight size={20} className={`text-gray-600 transition-transform ${step.completed ? 'opacity-0' : 'opacity-100 group-hover:translate-x-1'}`} />
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .animate-spin-slow {
                    animation: spin 8s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
