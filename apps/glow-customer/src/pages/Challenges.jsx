import React, { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { Camera, CheckCircle, Lock, Trophy, Calendar, Layout, Play, X, ArrowRight, Sparkles, Target, Flame } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import PageHeader from '../components/layout/PageHeader';

export default function Challenges() {
    const { isDark } = useTheme();
    const [cameraOpen, setCameraOpen] = useState(false);
    const [activeChallenge, setActiveChallenge] = useState(null);
    const [viewMode, setViewMode] = useState('active'); // 'active', 'comparison', 'timelapse'
    const webcamRef = useRef(null);

    const challenges = [
        { id: 1, name: 'Glass Skin 14-Day', reward: 500, days: 14, image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2670&auto=format&fit=crop' },
        { id: 2, name: 'Acne Clearance', reward: 800, days: 30, image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2673&auto=format&fit=crop' },
    ];

    const currentPhotos = [
        { day: 0, url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2574&auto=format&fit=crop', label: 'Day 0 - Baseline' },
        { day: 3, url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?q=80&w=2670&auto=format&fit=crop', label: 'Day 3 - Progress' },
    ];

    const handleJoin = (id) => {
        setActiveChallenge(id);
        setCameraOpen(true);
    };

    const handleCapture = () => {
        setCameraOpen(false);
        // setActiveChallenge(null); // Keep it active to show tabs
        alert("Day 0 Photo Uploaded! Challenge Started.");
    };

    if (cameraOpen) {
        return (
            <div className="fixed inset-0 bg-black z-50 flex flex-col">
                <Webcam
                    audio={false}
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    className="flex-1 object-cover"
                    videoConstraints={{ facingMode: "user" }}
                />
                <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4">
                    <button onClick={() => setCameraOpen(false)} className="bg-gray-800 text-white px-6 py-3 rounded-full">Cancel</button>
                    <button onClick={handleCapture} className="px-8 py-3 rounded-full font-bold text-white shadow-lg bg-pink-600">
                        Capture Day 0
                    </button>
                </div>
                <div className="absolute top-10 left-0 right-0 text-center">
                    <span className="bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur">Face forward required</span>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen pb-24 ${isDark ? 'bg-zinc-950 text-white' : 'bg-stone-50 text-slate-900'}`}>
            <PageHeader title="Glow Challenges" rightElement={
                <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full text-primary">
                    <Flame size={14} fill="currentColor" />
                    <span className="text-xs font-bold">7</span>
                </div>
            } />

            <main className="p-6">
                <h1 className="text-3xl font-bold mb-2">Challenges</h1>
                <p className="text-gray-400 mb-8">Commit to a journey. Earn rewards.</p>

                {/* View Mode Tabs */}
                {activeChallenge && (
                    <div className="flex bg-gray-900/50 p-1 rounded-2xl mb-6 border border-white/5">
                        <button onClick={() => setViewMode('active')} className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${viewMode === 'active' ? 'bg-primary text-white shadow-lg' : 'text-gray-500'}`}>Status</button>
                        <button onClick={() => setViewMode('comparison')} className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${viewMode === 'comparison' ? 'bg-primary text-white shadow-lg' : 'text-gray-500'}`}>Compare</button>
                        <button onClick={() => setViewMode('timelapse')} className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${viewMode === 'timelapse' ? 'bg-primary text-white shadow-lg' : 'text-gray-500'}`}>Journey</button>
                    </div>
                )}

                {/* COMPARISON VIEW */}
                {viewMode === 'comparison' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <div className="grid grid-cols-2 gap-2 relative">
                            {currentPhotos.map((photo, i) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 relative">
                                        <img src={photo.url} className="w-full h-full object-cover" alt="" />
                                        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold">Day {photo.day}</div>
                                    </div>
                                    <p className="text-[10px] text-center font-bold uppercase text-gray-500 tracking-widest">{photo.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl flex items-start gap-4">
                            <div className="size-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                                <Sparkles size={20} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-primary mb-1">AI Visualization</p>
                                <p className="text-[11px] text-gray-300 leading-relaxed">Redness in the cheek area has decreased by <span className="font-bold text-green-500">12%</span> since Day 0.</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* TIMELAPSE VIEW */}
                {viewMode === 'timelapse' && (
                    <div className="space-y-6 animate-in zoom-in-95 duration-500">
                        <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-primary/30 relative">
                            <img src={currentPhotos[1].url} className="w-full h-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                            <div className="absolute bottom-8 left-0 right-0 p-6 flex items-end justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold">Skin Journey</h3>
                                    <p className="text-sm text-gray-400">14-Day Transformation</p>
                                </div>
                                <button className="size-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/50 group active:scale-95 transition-all">
                                    <Play size={28} className="ml-1 group-hover:scale-110" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ACTIVE CHALLENGE VIEW (Original with improvements) */}
                {viewMode === 'active' && activeChallenge && (
                    <div className="bg-zinc-900 border border-primary/30 rounded-3xl p-6 relative overflow-hidden transition-all duration-500 mb-8">
                        <div className="absolute top-0 right-0 text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl bg-primary text-white">
                            IN PROGRESS
                        </div>

                        <div className="flex items-start gap-4 mb-6">
                            <img
                                src={challenges.find(c => c.id === activeChallenge)?.image}
                                alt="Challenge"
                                className="w-16 h-16 rounded-xl object-cover"
                            />
                            <div>
                                <h2 className="text-xl font-bold mb-1">{challenges.find(c => c.id === activeChallenge)?.name}</h2>
                                <p className="text-sm text-gray-400">Day 1 of {challenges.find(c => c.id === activeChallenge)?.days}</p>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-6 px-2 relative">
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-800 -z-10" />
                            {[0, 3, 7, 14].map((day, i) => (
                                <div key={day} className="flex flex-col items-center gap-2 bg-gray-900 z-10 p-1 rounded-lg">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-all ${i === 0
                                        ? 'bg-primary border-primary text-white'
                                        : 'bg-gray-800 border-gray-700 text-gray-500'
                                        }`}>
                                        {i === 0 ? <CheckCircle size={14} className="text-white" /> : day}
                                    </div>
                                    <span className="text-[10px] text-gray-500">Day {day}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-gray-800/50 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gray-700 overflow-hidden">
                                    <img src={currentPhotos[0].url} className="w-full h-full object-cover" alt="" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-bold">Baseline</p>
                                    <p className="text-xs font-bold text-green-500">Day 0</p>
                                </div>
                            </div>
                            <button className="border border-dashed border-primary/50 rounded-xl flex flex-col items-center justify-center gap-1 text-primary hover:text-white transition-colors py-2">
                                <Camera size={16} />
                                <span className="text-xs font-bold">Log Day 1</span>
                            </button>
                        </div>
                    </div>
                )}

                {!activeChallenge && (
                    <>
                        <h2 className="text-lg font-bold mb-4">Available</h2>
                        <div className="space-y-6">
                            {challenges.map(c => (
                                <div key={c.id} className="group relative rounded-3xl overflow-hidden bg-gray-900 border border-white/5 hover:border-primary/30 transition-all">
                                    <div className="h-32 overflow-hidden">
                                        <img src={c.image} alt={c.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                                        <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent" />
                                    </div>
                                    <div className="p-5 relative -mt-10">
                                        <h3 className="text-2xl font-bold mb-1">{c.name}</h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                            <span className="flex items-center gap-1"><Calendar size={14} /> {c.days} Days</span>
                                            <span className="flex items-center gap-1 text-yellow-500"><Trophy size={14} /> {c.reward} Credits</span>
                                        </div>
                                        <button
                                            onClick={() => handleJoin(c.id)}
                                            className="w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-transform active:scale-95 bg-primary"
                                        >
                                            Start Challenge
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 rounded-2xl bg-gray-900/50 border border-gray-800 text-center">
                            <Lock className="mx-auto mb-2 text-gray-600" />
                            <p className="text-gray-500">Complete a challenge to unlock "Expert Mode"</p>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
