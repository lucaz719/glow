import React, { useState } from 'react';

export default function Moderation() {
    const [activeTab, setActiveTab] = useState('Photos');

    return (
        <div className="p-4 md:p-8 space-y-6 pb-24 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Moderation Queue</h1>
                    <p className="text-sm text-primary font-mono font-bold uppercase tracking-widest">Live Triage Stream</p>
                </div>
                <div className="flex gap-2">
                    <button className="size-10 flex items-center justify-center rounded-full bg-surface dark:bg-card-dark border border-white/10 hover:bg-white/5 transition-colors text-white">
                        <span className="material-symbols-outlined text-xl">tune</span>
                    </button>
                    <button className="size-10 flex items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-xl">notifications</span>
                    </button>
                </div>
            </div>

            {/* Tab Control */}
            <div className="flex p-1 bg-surface dark:bg-card-dark rounded-xl border border-white/5">
                {['Reviews', 'Photos', 'Comments'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeTab === tab
                                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                : 'text-slate-500 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Pending</p>
                    <p className="text-3xl font-bold mt-1 text-white">128</p>
                </div>
                <div className="bg-danger/10 border border-danger/20 p-4 rounded-xl">
                    <p className="text-[10px] text-danger font-bold uppercase tracking-widest">High Risk</p>
                    <p className="text-3xl font-bold mt-1 text-white">24</p>
                </div>
            </div>

            {/* Queue List */}
            <div className="space-y-4">
                {activeTab === 'Photos' && (
                    <div className="flex flex-col gap-3 group animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center px-1">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Urgent Priority</h3>
                            <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold border border-primary/20">NSFW DETECTED</span>
                        </div>
                        <div className="bg-card-dark rounded-2xl p-4 shadow-sm border border-danger/30">
                            <div className="flex gap-4">
                                <div className="relative w-24 h-32 rounded-xl overflow-hidden bg-surface shrink-0 group/img">
                                    <div className="absolute inset-0 grayscale bg-center bg-no-repeat bg-cover opacity-60 blur-md group-hover/img:blur-none transition-all duration-300" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChXCo28eGl-i5-W_B7hnFqFnvjlluFtkvH2eKqZpMtbubFpUc1W0hXwkMLQnx9kRaH9G0-6cEh2eYXh8eXYpedHoZJZZoXPf6v0MDcPWTsBhBKfZI_dOHeaHs27zF8e9y6bz2uziYYIt_FWAsDt3wH1UN-B7jZD4DNacM0tZHPa3bdudn_mfgKITmo7vebcVpGJ6yV33KwotgZM4FmF1W02ftum-In5oaxuk-f3A-RCqjHjQ5PYrMLPYt-BgE9sykU0JfADyJXsRgH")' }}></div>
                                    <div className="absolute inset-0 flex items-center justify-center group-hover/img:opacity-0 transition-opacity">
                                        <span className="material-symbols-outlined text-white/50">visibility_off</span>
                                    </div>
                                </div>
                                <div className="flex flex-col flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-base text-white">sam_77</h4>
                                            <p className="text-xs text-slate-400 mt-0.5">Summer Fitness Challenge</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs font-bold text-danger">94% RISK</span>
                                            <div className="w-16 h-1 bg-surface rounded-full mt-1 overflow-hidden">
                                                <div className="h-full bg-danger rounded-full" style={{ width: '94%' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <div className="flex items-center gap-2 text-[10px] font-bold py-1 px-2 bg-danger/10 text-danger rounded-lg w-fit border border-danger/20">
                                            <span className="material-symbols-outlined text-sm">warning</span>
                                            Flag: NSFW • AI Confidence: 98%
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-bold py-1 px-2 bg-surface text-slate-400 rounded-lg w-fit border border-white/5">
                                            <span className="material-symbols-outlined text-sm">schedule</span>
                                            Uploaded 2m ago
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 mt-4">
                                <button className="flex-1 h-12 rounded-xl bg-danger text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-red-700 transition-colors">
                                    <span className="material-symbols-outlined text-lg">delete</span> Remove
                                </button>
                                <button className="flex-1 h-12 rounded-xl bg-surface text-slate-300 font-bold text-sm flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 transition-colors">
                                    <span className="material-symbols-outlined text-lg">check_circle</span> Approve
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'Reviews' && (
                    <div className="bg-card-dark rounded-2xl p-4 shadow-sm border border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="size-10 rounded-full bg-surface shrink-0 bg-center bg-cover border border-white/10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBlZLuJk44mIf5qL37899SFJjPtTMgTfopFdQX63knvwWR5QyEWyNT0edDne9VlXcR1peIUybw3HlEnZlpsoDX7m3CPg8AnuMex5HI27qZcYiXHuCYyrvfKDDOQPytD9qoLGIUSmR5PIq-tG1e2zVxk5mYJgbkmMx55bom631EPpPGnpNsPzQ7hpiv-UQhfwD2-VHplHyJX5MrahMpAugoTzBrFO14fsLRNbV2cGazaee0wEYe7Pgs7-hxUrS-z2ZC0gxFKFPyZBTzO")' }}></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <h4 className="font-bold text-base text-white">alex_d</h4>
                                    <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full border border-primary/20">RISK: 89%</span>
                                </div>
                                <div className="flex gap-0.5 text-amber-400 mt-0.5">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <span key={i} className={`material-symbols-outlined text-sm ${i === 1 ? 'fill-1' : 'fill-0'}`}>star</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-surface/50 p-3 rounded-xl mb-4 border border-white/5">
                            <p className="text-sm leading-relaxed text-slate-300">
                                "This product is a total scam, don't buy it! Visit cheap-links.com for the real deal and 90% off everything."
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            <div className="bg-surface/50 p-2 rounded-lg text-center border border-white/5">
                                <p className="text-[10px] uppercase text-slate-500 font-bold">Sentiment</p>
                                <p className="text-xs font-bold text-danger">Highly Negative</p>
                            </div>
                            <div className="bg-surface/50 p-2 rounded-lg text-center border border-white/5">
                                <p className="text-[10px] uppercase text-slate-500 font-bold">Primary Flag</p>
                                <p className="text-xs font-bold text-primary">External Link</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex-1 h-12 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-cyan-600 transition-colors">
                                <span className="material-symbols-outlined text-lg">done_all</span> Approve
                            </button>
                            <button className="flex-1 h-12 rounded-xl border-2 border-danger text-danger font-bold text-sm flex items-center justify-center gap-2 hover:bg-danger/10 transition-colors">
                                <span className="material-symbols-outlined text-lg">block</span> Reject
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
