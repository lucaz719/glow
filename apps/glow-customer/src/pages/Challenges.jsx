import React, { useState, useEffect, useRef } from 'react';
import { Camera, CheckCircle, Trophy, Play, X, ChevronRight, Package, Image as ImageIcon, Flame, AlertCircle, RefreshCw, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import PageHeader from '../components/layout/PageHeader';
import { MockDB } from '../services/MockDB';
import CameraModal from '../components/CameraModal';

export default function Challenges({ user }) {
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const [activeChallenges, setActiveChallenges] = useState([]);
    const [selectedChallenge, setSelectedChallenge] = useState(null);
    const [pantry, setPantry] = useState([]);
    const [showProductPicker, setShowProductPicker] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [reminderTime, setReminderTime] = useState('08:00');
    const [dailyUsage, setDailyUsage] = useState("5");
    const [isEditingTime, setIsEditingTime] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showCamera, setShowCamera] = useState(false);
    const fileInputRef = useRef(null);

    const location = useLocation();

    // Load initial data and handle URL triggers
    useEffect(() => {
        const loadData = async () => {
            try {
                const userData = await MockDB.getUser(user.id);
                setPantry(userData.pantry || []);
                const active = await MockDB.getActiveChallenges(user.id);
                setActiveChallenges(active);

                // Handle notification trigger from URL params
                const params = new URLSearchParams(location.search);
                const action = params.get('action');
                const cid = params.get('challengeId');

                if (action === 'camera' && cid) {
                    const c = active.find(ch => ch.id === cid);
                    if (c && !isTodayLogged(c)) {
                        setSelectedChallenge(c);
                        setShowCamera(true);
                        // Clear params so it doesn't re-trigger on reload/navigation
                        navigate('/challenges', { replace: true });
                    }
                }

                setLoading(false);
            } catch (err) {
                setError("Failed to load journeys. Please reset.");
                setLoading(false);
            }
        };
        loadData();
    }, [user.id, location.search]);

    const handleJoin = async () => {
        if (!selectedProduct) return;
        setShowProductPicker(false);
        const result = await MockDB.startChallenge(user.id, selectedProduct, reminderTime, dailyUsage);
        if (result.success) {
            window.location.reload();
        }
    };

    const handleUpdateTime = async () => {
        const result = await MockDB.updateChallengeReminder(user.id, selectedChallenge.id, reminderTime);
        if (result.success) {
            setIsEditingTime(false);
            const updated = await MockDB.getActiveChallenges(user.id);
            setActiveChallenges(updated);
            setSelectedChallenge(updated.find(c => c.id === selectedChallenge.id));
        }
    };

    const handleCameraCapture = async (imageBase64) => {
        if (!selectedChallenge) return;
        const result = await MockDB.logChallengeDay(user.id, selectedChallenge.id, imageBase64);
        setShowCamera(false);
        if (result.success) {
            window.location.reload();
        } else {
            alert(result.message);
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !selectedChallenge) return;

        const reader = new FileReader();
        reader.onloadend = async () => {
            const imageBase64 = reader.result;
            const result = await MockDB.logChallengeDay(user.id, selectedChallenge.id, imageBase64);

            if (result.success) {
                window.location.reload();
            } else {
                alert(result.message);
            }
        };
        reader.readAsDataURL(file);
    };

    const isTodayLogged = (challenge) => {
        if (!challenge || !challenge.completedDays) return false;
        const today = new Date().toLocaleDateString('en-CA');
        return challenge.completedDays.some(d => d.date === today);
    };

    if (loading) return <div className="min-h-screen p-8 text-center text-primary font-bold">Initializing Glow Journey...</div>;

    return (
        <div className={`min-h-screen pb-24 ${isDark ? 'bg-zinc-950 text-white' : 'bg-stone-50 text-slate-900'}`}>
            <PageHeader title="Skin Journey" rightElement={
                <button onClick={() => setShowProductPicker(true)} className="size-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Play size={18} fill="currentColor" />
                </button>
            } />

            <main className="p-6">
                {/* Dashboard Header */}
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold mb-1">My Journeys</h1>
                        <p className="text-gray-500 text-sm font-medium">30 days of visual skin proof.</p>
                    </div>
                    <button
                        onClick={() => { if (confirm("NUKE SYSTEM? This clears ALL data.")) MockDB.nukeDB() }}
                        className="bg-red-500/10 text-red-500 text-[10px] font-black uppercase px-4 py-2 rounded-full border border-red-500/20"
                    >
                        Nuke DB
                    </button>
                </div>

                {/* Challenges List */}
                <div className="space-y-4">
                    {activeChallenges.map((c) => (
                        <div key={c.id} className="bg-zinc-900/80 border border-white/5 rounded-[2rem] p-5">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="size-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-primary overflow-hidden border border-white/5">
                                    {c.completedDays.length > 0 ? (
                                        <img src={c.completedDays[c.completedDays.length - 1].photoUrl} className="w-full h-full object-cover" alt="" />
                                    ) : (
                                        <Package size={28} className="opacity-50" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg">{c.productName}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]"
                                                style={{ width: `${(c.completedDays.length / 30) * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-[10px] font-black text-gray-500">{c.completedDays.length}/30</span>
                                    </div>
                                    {/* Remaining Quantity Display */}
                                    {(() => {
                                        const p = pantry.find(pi => pi.productId === c.productId);
                                        if (p && p.totalQuantity !== undefined) {
                                            const daysLeft = Math.floor(p.totalQuantity / (c.dailyUsage || 1));
                                            return (
                                                <p className={`text-[10px] font-black mt-1 ${daysLeft < 3 ? 'text-red-500 animate-pulse' : 'text-primary/70'}`}>
                                                    REMAINING: {p.totalQuantity}{p.unit || 'ml'} (~{daysLeft} days left)
                                                </p>
                                            );
                                        }
                                        return null;
                                    })()}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                {!isTodayLogged(c) ? (
                                    <button
                                        onClick={() => {
                                            setSelectedChallenge(c);
                                            setShowCamera(true);
                                        }}
                                        className="flex-1 bg-white text-black py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl shadow-white/5"
                                    >
                                        <Camera size={18} />
                                        Log Day {c.completedDays.length + 1} Selfie
                                    </button>
                                ) : (
                                    <div className="flex-1 bg-green-500/10 border border-green-500/20 py-4 rounded-2xl flex items-center justify-center gap-2">
                                        <CheckCircle size={18} className="text-green-500" />
                                        <span className="text-green-500 font-bold text-sm uppercase">Day {c.completedDays.length} Complete</span>
                                    </div>
                                )}
                                <button
                                    onClick={() => setSelectedChallenge(c)}
                                    className="size-14 bg-zinc-800 rounded-2xl flex items-center justify-center text-white active:scale-90"
                                >
                                    <Play size={18} fill="currentColor" />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div
                        onClick={() => setShowProductPicker(true)}
                        className="py-12 text-center bg-zinc-900/30 border-2 border-dashed border-white/5 rounded-[3rem] cursor-pointer hover:bg-zinc-900/50 transition-colors"
                    >
                        <Target size={40} className="mx-auto mb-3 text-zinc-700" />
                        <h2 className="text-lg font-bold">Add Another Journey</h2>
                        <p className="text-xs text-zinc-500 font-medium">Track progress for a new product.</p>
                    </div>
                </div>

                {/* Detailed View Modal */}
                {
                    selectedChallenge && (
                        <div className="fixed inset-0 z-[120] bg-zinc-950 animate-in slide-in-from-right duration-300">
                            <header className="p-6 flex items-center justify-between border-b border-white/5">
                                <button onClick={() => setSelectedChallenge(null)} className="flex items-center gap-1 text-primary font-bold">
                                    <ArrowLeft size={20} />
                                    Back
                                </button>
                                <h2 className="font-black uppercase tracking-widest text-xs">Journey Progress</h2>
                                <button
                                    onClick={async () => {
                                        if (confirm("Restart this journey?")) {
                                            await MockDB.startChallenge(user.id, { id: selectedChallenge.productId, name: selectedChallenge.productName });
                                            window.location.reload();
                                        }
                                    }}
                                    className="text-red-500 text-[10px] font-bold border border-red-500/20 px-3 py-1 rounded-full"
                                >
                                    Restart
                                </button>
                            </header>

                            <div className="p-6 overflow-y-auto h-full pb-32">
                                <div className="bg-zinc-900 border border-white/5 p-6 rounded-[2.5rem] mb-8">
                                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Ongoing Challenge</p>
                                    <h3 className="text-2xl font-black mb-1">{selectedChallenge.productName}</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-zinc-500 font-bold text-xs">
                                            <Flame size={14} className="text-orange-500" />
                                            Day {selectedChallenge.completedDays.length + 1} of 30
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {isEditingTime ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="time"
                                                        value={reminderTime}
                                                        onChange={(e) => setReminderTime(e.target.value)}
                                                        className="bg-black/40 border border-white/10 rounded-lg px-2 py-1 text-xs font-bold text-primary outline-none"
                                                    />
                                                    <button onClick={handleUpdateTime} className="size-8 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
                                                        <CheckCircle size={14} />
                                                    </button>
                                                    <button onClick={() => setIsEditingTime(false)} className="size-8 bg-zinc-800 text-zinc-500 rounded-lg flex items-center justify-center">
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        setReminderTime(selectedChallenge.reminderTime || '08:00');
                                                        setIsEditingTime(true);
                                                    }}
                                                    className="text-[10px] font-black text-zinc-500 bg-zinc-800/50 px-3 py-1.5 rounded-xl border border-white/5 flex items-center gap-2"
                                                >
                                                    <RefreshCw size={10} />
                                                    {selectedChallenge.reminderTime || '08:00 AM'}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-5 gap-2 mb-8">
                                    {Array.from({ length: 30 }).map((_, i) => {
                                        const day = selectedChallenge.completedDays[i];
                                        const isActive = i === selectedChallenge.completedDays.length;
                                        const isDone = i < selectedChallenge.completedDays.length;

                                        return (
                                            <div
                                                key={i}
                                                className={`aspect-square rounded-xl flex items-center justify-center overflow-hidden border-2 transition-all ${isDone ? 'bg-zinc-800 border-primary/50' :
                                                    isActive ? 'bg-primary/10 border-primary animate-pulse shadow-[0_0_10px_rgba(var(--primary-rgb),0.3)]' :
                                                        'bg-zinc-900 border-zinc-900'
                                                    }`}
                                            >
                                                {day ? (
                                                    <img src={day.photoUrl} className="w-full h-full object-cover" alt="" />
                                                ) : (
                                                    <span className={`text-[10px] font-black ${isActive ? 'text-primary' : 'text-zinc-800'}`}>{i + 1}</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                <h4 className="font-black text-sm uppercase mb-4 text-zinc-500">Photo Feed</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {[...selectedChallenge.completedDays].reverse().map((day, i) => (
                                        <div key={i} className="aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 relative">
                                            <img src={day.photoUrl} className="w-full h-full object-cover" alt="" />
                                            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-bold">
                                                DAY {selectedChallenge.completedDays.length - i}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )
                }

                {/* Camera System */}
                {
                    showCamera && (
                        <CameraModal
                            onCapture={handleCameraCapture}
                            onClose={() => setShowCamera(false)}
                        />
                    )
                }

                {/* Hidden File Input fallback */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*"
                    capture="user"
                />

                {/* Product Picker */}
                {
                    showProductPicker && (
                        <div className="fixed inset-0 z-[200] flex items-end justify-center p-4">
                            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowProductPicker(false)} />
                            <div className="relative w-full max-w-md bg-zinc-900 border border-white/5 rounded-[3rem] p-8 animate-in slide-in-from-bottom">
                                <h3 className="text-2xl font-black mb-2">New Journey</h3>
                                <p className="text-zinc-500 text-sm mb-8 font-bold">Select a product to start tracking.</p>
                                <div className="space-y-3 max-h-[40vh] overflow-y-auto mb-6">
                                    {pantry.map((item, i) => (
                                        <button
                                            key={item.id}
                                            onClick={() => setSelectedProduct(item)}
                                            className={`w-full border p-5 rounded-3xl flex items-center gap-4 active:scale-95 transition-all text-left group ${selectedProduct?.id === item.id ? 'bg-primary/20 border-primary' : 'bg-black/40 border-white/5 hover:border-primary/50'}`}
                                        >
                                            <div className="size-14 bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-600 group-hover:text-primary">
                                                <Package size={28} />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-black text-lg">{item.name}</p>
                                                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">{item.brand}</p>
                                            </div>
                                            {selectedProduct?.id === item.id && <CheckCircle size={16} className="text-primary" />}
                                        </button>
                                    ))}
                                </div>

                                <div className="mb-8 p-6 bg-black/40 border border-white/5 rounded-3xl">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3">Daily Proof Timing</label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="time"
                                            value={reminderTime}
                                            onChange={(e) => setReminderTime(e.target.value)}
                                            className="flex-1 bg-zinc-800 border-none rounded-2xl p-4 text-xl font-black text-primary text-center outline-none focus:ring-2 ring-primary/50"
                                        />
                                        <div className="text-zinc-600 font-bold text-sm">Preferred Time</div>
                                    </div>
                                </div>

                                <div className="mb-8 p-6 bg-black/40 border border-white/5 rounded-3xl">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3">Daily Usage Amount (ml/g)</label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="number"
                                            value={dailyUsage}
                                            onChange={(e) => setDailyUsage(e.target.value)}
                                            className="flex-1 bg-zinc-800 border-none rounded-2xl p-4 text-xl font-black text-primary text-center outline-none focus:ring-2 ring-primary/50"
                                        />
                                        <div className="text-zinc-600 font-bold text-sm">Per Entry</div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleJoin}
                                    disabled={!selectedProduct}
                                    className={`w-full py-5 rounded-[2rem] font-black text-lg shadow-xl transition-all ${selectedProduct ? 'bg-primary text-white shadow-primary/20 active:scale-95' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
                                >
                                    Start 30-Day Journey
                                </button>
                            </div>
                        </div>
                    )
                }
            </main >
        </div >
    );
}

// Support Lucide Icon
const Target = ({ size, className }) => (
    <div className={className}>
        <div style={{ width: size, height: size }} className="border-4 border-current rounded-full flex items-center justify-center p-2 opacity-20">
            <div className="w-full h-full bg-current rounded-full" />
        </div>
    </div>
);
