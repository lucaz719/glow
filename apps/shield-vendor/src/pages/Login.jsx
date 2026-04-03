import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../services/MockDB';

export default function Login({ onLogin }) {
    const [vendorName, setVendorName] = useState('');
    const [vendorEmail, setVendorEmail] = useState('');
    const [password, setPassword] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [mode, setMode] = useState('login'); // Default to login for business context
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!vendorName.trim() || !password.trim()) return;

        setLoading(true);
        setError('');
        setSuccessMsg('');
        try {
            await new Promise(r => setTimeout(r, 800)); // Realism

            let vendor;
            if (mode === 'login') {
                vendor = await MockDB.vendorLogin(vendorName, password);
            } else {
                if (!vendorEmail.includes('@')) {
                    setError('Please enter a valid business email');
                    setLoading(false);
                    return;
                }
                const res = await MockDB.registerVendor(vendorName, vendorEmail, password, location || 'Pending Verification');
                if (res.pending) {
                    setSuccessMsg(res.message);
                    setLoading(false);
                    setVendorName('');
                    setVendorEmail('');
                    setPassword('');
                    setLocation('');
                    return;
                }
                vendor = res;
            }

            onLogin(vendor);
            navigate('/');
        } catch (err) {
            setError(err.message || "Authentication failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden font-sans">
            {/* High-End Visual Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-sm z-10">
                {/* Header Branding */}
                <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
                    <div className="inline-flex items-center justify-center p-4 rounded-[2rem] bg-zinc-900 border border-white/10 shadow-2xl mb-6">
                        <span className="material-symbols-outlined text-5xl text-primary">storefront</span>
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 mb-2 leading-tight">
                        VENDOR<br />CONSOLE
                    </h1>
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em]">Authorized Business Access</p>
                </div>

                <div className="bg-zinc-900/40 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]">

                    {/* Explicit Selection Tabs */}
                    <div className="grid grid-cols-2 p-1.5 bg-black/40 rounded-2xl mb-10 border border-white/5">
                        <button
                            onClick={() => { setMode('login'); setVendorName(''); setPassword(''); setError(''); setSuccessMsg(''); }}
                            className={`py-3 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${mode === 'login' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => { setMode('register'); setVendorName(''); setVendorEmail(''); setPassword(''); setLocation(''); setError(''); setSuccessMsg(''); }}
                            className={`py-3 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${mode === 'register' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
                        >
                            Register
                        </button>
                    </div>

                    <div className="space-y-8">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-white mb-2">
                                {mode === 'login' ? 'System Access' : 'Business Registration'}
                            </h2>
                            <p className="text-zinc-500 text-[11px] leading-relaxed px-4">
                                {mode === 'login'
                                    ? 'Enter your business credentials to access the inventory console.'
                                    : 'Initialize a new authorized business node with a secure key.'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Business Identity</label>
                                    <div className="relative group">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">business</span>
                                        <input
                                            type="text"
                                            value={vendorName}
                                            onChange={(e) => setVendorName(e.target.value)}
                                            className="w-full bg-black/60 border border-white/10 rounded-2xl pl-12 pr-4 py-5 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                            placeholder={mode === 'login' ? "Business name..." : "e.g. Elegant Salon HQ"}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                {mode === 'register' && (
                                    <>
                                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Business Email</label>
                                            <div className="relative group">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">mail</span>
                                                <input
                                                    type="email"
                                                    value={vendorEmail}
                                                    onChange={(e) => setVendorEmail(e.target.value)}
                                                    className="w-full bg-black/60 border border-white/10 rounded-2xl pl-12 pr-4 py-5 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                                    placeholder="admin@business.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Business Location / Address</label>
                                            <div className="relative group">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">location_on</span>
                                                <input
                                                    type="text"
                                                    value={location}
                                                    onChange={(e) => setLocation(e.target.value)}
                                                    className="w-full bg-black/60 border border-white/10 rounded-2xl pl-12 pr-4 py-5 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                                    placeholder="123 Example St, City, State"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 ml-1">Console Master Key</label>
                                    <div className="relative group">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-600 group-focus-within:text-primary transition-colors">key</span>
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
                            {successMsg && <p className="text-emerald-500 text-[10px] font-bold text-center animate-pulse">{successMsg}</p>}

                            <button
                                type="submit"
                                disabled={loading || !vendorName || !password || (mode === 'register' && !vendorEmail)}
                                className="w-full py-5 bg-white text-black hover:bg-zinc-200 disabled:opacity-20 disabled:grayscale rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                                ) : (
                                    <>
                                        <span>{mode === 'login' ? 'Log Into Console' : 'Register My Business'}</span>
                                        <span className="material-symbols-outlined !text-lg">{mode === 'login' ? 'login' : 'add_business'}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-10 text-center space-y-4">
                    <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest leading-relaxed">
                        Authorized Business Access Layer
                    </p>
                    <div className="h-px w-12 bg-zinc-800 mx-auto"></div>
                </div>
            </div>
        </div>
    );
}
