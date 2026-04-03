import React, { useState } from 'react';
import { MockDB } from '../services/MockDB';

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [mode, setMode] = useState('signup'); // Default to signup

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) return;

        setLoading(true);
        setError('');
        try {
            await new Promise(r => setTimeout(r, 800));
            let user;
            if (mode === 'signup') {
                user = await MockDB.registerUser(username, password);
            } else {
                user = await MockDB.login(username, password);
            }
            onLogin(user);
        } catch (err) {
            setError(err.message || "Authentication failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden font-sans">
            {/* High-End Visual Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-sm z-10">
                {/* Header Branding */}
                <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
                    <div className="inline-flex items-center justify-center p-4 rounded-[2rem] bg-zinc-900 border border-white/10 shadow-2xl mb-6">
                        <span className="material-symbols-outlined text-5xl text-primary font-variation-fill">verified_user</span>
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 mb-2">
                        GLOW SHIELD
                    </h1>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">Product Authenticity Node</p>
                </div>

                <div className="bg-zinc-900/40 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]">

                    {/* Explicit Selection Tabs */}
                    <div className="grid grid-cols-2 p-1.5 bg-black/40 rounded-2xl mb-10 border border-white/5">
                        <button
                            onClick={() => { setMode('signup'); setUsername(''); setPassword(''); setError(''); }}
                            className={`py-3 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${mode === 'signup' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
                        >
                            Create Account
                        </button>
                        <button
                            onClick={() => { setMode('login'); setUsername(''); setPassword(''); setError(''); }}
                            className={`py-3 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${mode === 'login' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
                        >
                            Sign In
                        </button>
                    </div>

                    <div className="space-y-8">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-white mb-2">
                                {mode === 'signup' ? 'Join the Ledger' : 'Access Vault'}
                            </h2>
                            <p className="text-zinc-500 text-[11px] leading-relaxed px-4">
                                {mode === 'signup'
                                    ? 'Enter a unique username and secure password to initialize your profile.'
                                    : 'Enter your credentials to sync your verified product pantry.'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Identity Tag</label>
                                    <div className="relative group">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">person</span>
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="w-full bg-black/60 border border-white/10 rounded-2xl pl-12 pr-4 py-5 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                            placeholder={mode === 'signup' ? "Choose your ID..." : "Your username..."}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Security Key</label>
                                    <div className="relative group">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">lock</span>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-black/60 border border-white/10 rounded-2xl pl-12 pr-4 py-5 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>

                            {error && <p className="text-red-500 text-[10px] font-bold text-center animate-bounce">{error}</p>}

                            <button
                                type="submit"
                                disabled={loading || !username || !password}
                                className="w-full py-5 bg-white text-black hover:bg-zinc-200 disabled:opacity-20 disabled:grayscale rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                                ) : (
                                    <>
                                        <span>{mode === 'signup' ? 'Create My Account' : 'Log Into Account'}</span>
                                        <span className="material-symbols-outlined !text-lg">{mode === 'signup' ? 'bolt' : 'login'}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-10 text-center space-y-4">
                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest leading-relaxed">
                        Securely decentralized via Local Ledger
                    </p>
                    <div className="h-px w-12 bg-zinc-800 mx-auto"></div>
                </div>
            </div>
        </div>
    );
}
