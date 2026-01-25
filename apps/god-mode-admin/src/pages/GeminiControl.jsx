import React, { useState } from 'react';
import { Sparkles, Save, Terminal, Cpu, Zap } from 'lucide-react';
import { saveSystemConfig } from '../services/firestoreService';

export default function GeminiControl() {
    const [temp, setTemp] = useState(0.7);
    const [mode, setMode] = useState('Balanced');
    const [prompt, setPrompt] = useState("You are an expert dermatologist and anti-counterfeit agent. Analyze the provided image for batch code consistency and packaging irregularities...");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        await saveSystemConfig(prompt, temp, mode);
        setTimeout(() => setSaving(false), 1000);
    };

    return (
        <div className="min-h-screen bg-black text-white pl-80 pr-12 py-12 font-mono">
            {/* Header */}
            <div className="flex items-end gap-4 mb-12 border-b border-purple-900/30 pb-6">
                <div className="w-16 h-16 bg-purple-900/10 rounded-2xl flex items-center justify-center border border-purple-500/20">
                    <Sparkles className="text-purple-400" size={32} />
                </div>
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2">GEMINI CORE v2.5</h1>
                    <div className="flex items-center gap-4 text-xs text-purple-400/60 uppercase tracking-widest">
                        <span className="flex items-center gap-2"><Cpu size={12} /> Neural Engine Active</span>
                        <span className="flex items-center gap-2"><Zap size={12} /> Low Latency Mode</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Configuration Panel */}
                <div className="col-span-4 space-y-6">
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-10">
                            <Cpu size={100} />
                        </div>
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Model Parameters</h2>

                        <div className="mb-8">
                            <div className="flex justify-between text-xs mb-2 text-gray-500">
                                <span>Temperature (Creativity)</span>
                                <span className="text-purple-400 font-bold">{temp}</span>
                            </div>
                            <input
                                type="range" min="0" max="1" step="0.1"
                                value={temp} onChange={(e) => setTemp(e.target.value)}
                                className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                            />
                            <div className="flex justify-between text-[10px] text-gray-700 mt-2">
                                <span>Precise</span>
                                <span>Creative</span>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-xs mb-2 text-gray-500">
                                <span>Operational Mode</span>
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                                {['Balanced', 'Strict (Anti-Counterfeit)', 'Creative (Routine Planning)'].map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setMode(m)}
                                        className={`text-left text-xs p-3 rounded border transition-all ${mode === m
                                                ? 'bg-purple-900/20 border-purple-500 text-purple-300'
                                                : 'bg-black border-gray-800 text-gray-500 hover:border-gray-600'
                                            }`}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-ping mb-4" />
                        <h3 className="text-white font-bold text-sm">System Healthy</h3>
                        <p className="text-xs text-gray-600 mt-1">API Latency: 45ms</p>
                    </div>
                </div>

                {/* Terminal / Prompt Editor */}
                <div className="col-span-8">
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden flex flex-col h-[600px]">
                        <div className="bg-[#111] px-4 py-2 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Terminal size={14} />
                                <span>root@gemini-core:~/system-prompt</span>
                            </div>
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                            </div>
                        </div>

                        <div className="flex-1 p-0 relative">
                            <textarea
                                className="w-full h-full bg-transparent text-gray-300 p-6 font-mono text-sm resize-none focus:outline-none leading-relaxed selection:bg-purple-500/30"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                spellCheck="false"
                            />
                        </div>

                        <div className="p-4 border-t border-white/5 bg-[#050505] flex justify-end">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className={`flex items-center gap-2 px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${saving
                                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                        : 'bg-white text-black hover:bg-purple-400 hover:shadow-[0_0_20px_rgba(192,132,252,0.5)]'
                                    }`}
                            >
                                <Save size={14} />
                                {saving ? 'Compiling...' : 'Deploy Configuration'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
