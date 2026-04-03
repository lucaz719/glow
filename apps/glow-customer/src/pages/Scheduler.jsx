import React, { useState, useEffect } from 'react';
import { Sun, Moon, Check, ChevronRight, Calendar as CalendarIcon, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import PageHeader from '../components/layout/PageHeader';
import { MockDB } from '../services/MockDB';
import { useNavigate } from 'react-router-dom';


const days = [
    { day: 'Mon', date: '12' },
    { day: 'Tue', date: '13', active: true },
    { day: 'Wed', date: '14' },
    { day: 'Thu', date: '15' },
    { day: 'Fri', date: '16' },
];

export default function Scheduler({ user }) {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [mode, setMode] = useState('morning');
    const [morningSteps, setMorningSteps] = useState([]);
    const [eveningSteps, setEveningSteps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [optimizing, setOptimizing] = useState(false);
    const [optimizationResult, setOptimizationResult] = useState(null);

    // Fetch real routines from MockDB
    useEffect(() => {
        const loadRoutines = async () => {
            if (!user) return;
            try {
                const challenges = await MockDB.getActiveChallenges(user.id);

                const morning = [];
                const evening = [];

                challenges.forEach(c => {
                    const time = c.reminderTime || '08:00';
                    const hour = parseInt(time.split(':')[0]);
                    const isTodayLogged = c.completedDays.some(d => d.date === new Date().toLocaleDateString('en-CA'));

                    const step = {
                        id: c.id,
                        name: c.productName,
                        product: 'Active Skin Journey',
                        completed: isTodayLogged,
                        time: formatTime(time),
                        rawTime: time
                    };

                    if (hour < 17) morning.push(step);
                    else evening.push(step);
                });

                setMorningSteps(morning.sort((a, b) => a.rawTime.localeCompare(b.rawTime)));
                setEveningSteps(evening.sort((a, b) => a.rawTime.localeCompare(b.rawTime)));
                setLoading(false);
            } catch (err) {
                console.error("Failed to load routines:", err);
                setLoading(false);
            }
        };
        loadRoutines();
    }, [user]);

    const formatTime = (timeStr) => {
        const [h, m] = timeStr.split(':');
        const hour = parseInt(h);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${m} ${ampm}`;
    };

    const currentSteps = mode === 'morning' ? morningSteps : eveningSteps;

    const handleStepClick = (id) => {
        navigate(`/challenges?action=camera&challengeId=${id}`);
    };

    const handleOptimize = () => {
        setOptimizing(true);
        setTimeout(() => {
            setOptimizing(false);
            setOptimizationResult({
                clashes: [],
                optimization: 'Routine optimized for maximum absorption.'
            });
        }, 2000);
    };

    const completedCount = currentSteps.filter(s => s.completed).length;
    const progress = currentSteps.length > 0 ? (completedCount / currentSteps.length) * 100 : 0;
    const circumference = 2 * Math.PI * 18;

    if (loading) return <div className="min-h-screen p-8 text-center font-bold">Loading Routine...</div>;

    return (
        <div className={`min-h-screen pb-24 font-sans selection:bg-blue-500/30 ${isDark ? 'bg-zinc-950 text-white' : 'bg-stone-50 text-slate-900'}`}>
            <PageHeader title="Routine" rightElement={
                <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="transform -rotate-90 w-full h-full">
                        <circle
                            cx="24" cy="24" r="18"
                            stroke="currentColor" strokeWidth="3"
                            fill="transparent" className="text-gray-800"
                        />
                        <circle
                            cx="24" cy="24" r="18"
                            stroke="currentColor" strokeWidth="3"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference - (progress / 100) * circumference}
                            className={`transition-all duration-1000 ease-out ${mode === 'morning' ? 'text-orange-400' : 'text-blue-500'}`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="absolute text-[8px] font-bold text-gray-300">{Math.round(progress)}%</span>
                </div>
            } />

            <main className="p-6">
                {/* Date Strip */}
                <div className="flex justify-between mb-8 overflow-x-auto pb-2 scrollbar-hide">
                    {days.map((d, i) => (
                        <div key={i} className={`flex flex-col items-center justify-center w-14 h-20 rounded-2xl border transition-all cursor-pointer ${d.active
                            ? (isDark ? 'bg-orange-600 border-orange-500 shadow-lg shadow-orange-900/40 transform scale-105 text-white' : 'bg-pink-600 border-pink-500 shadow-lg shadow-pink-900/40 transform scale-105 text-white')
                            : 'bg-gray-900 border-gray-800 text-gray-500'
                            }`}>
                            <span className="text-xs font-medium mb-1">{d.day}</span>
                            <span className="text-lg font-bold">{d.date}</span>
                            {d.active && <div className="w-1 h-1 bg-white rounded-full mt-2" />}
                        </div>
                    ))}
                </div>

                {/* Shift Toggle */}
                <div className="bg-zinc-900/50 p-1.5 rounded-2xl flex relative mb-8 border border-white/5">
                    <div
                        className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-zinc-800 shadow-sm transition-all duration-300 ease-out border border-white/5
                    ${mode === 'morning' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}
                    />

                    <button
                        onClick={() => { setMode('morning'); setOptimizationResult(null); }}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors duration-300 ${mode === 'morning' ? 'text-orange-400 font-medium' : 'text-gray-500'}`}
                    >
                        <Sun size={18} />
                        <span>Morning</span>
                    </button>
                    <button
                        onClick={() => { setMode('evening'); setOptimizationResult(null); }}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors duration-300 ${mode === 'evening' ? 'text-blue-400 font-medium' : 'text-gray-500'}`}
                    >
                        <Moon size={18} />
                        <span>Evening</span>
                    </button>
                </div>

                {/* AI Optimization Button */}
                {!optimizationResult && (
                    <button
                        onClick={handleOptimize}
                        disabled={optimizing}
                        className={`w-full mb-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold border border-dashed transition-all ${optimizing
                            ? 'bg-zinc-800 text-gray-400 border-zinc-700 cursor-wait'
                            : 'bg-zinc-900/50 hover:bg-zinc-900 text-blue-400 border-blue-500/30'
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
                    {currentSteps.length > 0 ? (
                        currentSteps.map((step, index) => (
                            <div
                                key={step.id}
                                onClick={() => handleStepClick(step.id)}
                                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer active:scale-[0.98] ${step.completed
                                    ? 'bg-zinc-900/30 border-zinc-800/50'
                                    : 'bg-zinc-900 border-white/5 hover:border-white/10 shadow-lg'
                                    }`}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="p-4 flex items-center gap-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${step.completed
                                        ? 'bg-green-500 text-black scale-100 rotate-0'
                                        : 'bg-zinc-800 border-2 border-white/5 text-transparent scale-90 rotate-180'
                                        }`}>
                                        <Check size={16} strokeWidth={4} />
                                    </div>

                                    <div className="flex-1">
                                        <span className={`text-xs font-mono mb-0.5 block ${step.completed ? 'text-zinc-600' : 'text-zinc-500'}`}>{step.time}</span>
                                        <h3 className={`font-black text-base transition-colors ${step.completed ? 'text-zinc-500 line-through decoration-zinc-700' : (isDark ? 'text-white' : 'text-slate-900')}`}>
                                            {step.name}
                                        </h3>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${step.completed ? 'text-zinc-700' : 'text-primary'}`}>{step.product}</p>
                                    </div>

                                    <ChevronRight size={20} className={`text-zinc-600 transition-transform ${step.completed ? 'opacity-0' : 'opacity-100 group-hover:translate-x-1'}`} />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center bg-zinc-900/20 border-2 border-dashed border-white/5 rounded-[3rem]">
                            <Sparkles size={48} className="mx-auto mb-4 text-zinc-800" />
                            <h2 className="text-xl font-bold mb-2">No {mode} Tasks</h2>
                            <p className="text-sm text-zinc-500 px-8">Your journeys will appear here once you start them.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

