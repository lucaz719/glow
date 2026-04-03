import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, QrCode, Sparkles, Loader2, Leaf, Info, Package, Archive, CheckCircle, Barcode, Camera, MapPin, Truck } from 'lucide-react';
import { BrowserMultiFormatReader, DecodeHintType, BarcodeFormat } from '@zxing/library';
import PageHeader from '../components/layout/PageHeader';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

import { MockDB } from '../services/MockDB';

const Recycling = () => {
    // const { addCredits } = useAppContext(); // Removed, using MockDB
    const { communityProgress } = useAppContext();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selectedItems, setSelectedItems] = useState([]);
    const [scanning, setScanning] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [scannedItems, setScannedItems] = useState([]);

    const videoRef = useRef(null);
    const codeReaderRef = useRef(null);
    const isProcessingRef = useRef(false);

    // Mock Empty Products
    const emptyProducts = [
        { id: 1, name: "Hydrating Cleanser", brand: "CeraVe", size: "236ml" },
        { id: 2, name: "Niacinamide Serum", brand: "The Ordinary", size: "30ml" }
    ];

    const toggleItem = (id) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(i => i !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    const handleStartScan = () => {
        setScanning(true);
    };

    // Continuous scanning effect
    useEffect(() => {
        if (!scanning || step !== 2) return;

        let isMounted = true;
        let activeStream = null;

        const hints = new Map();
        hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_13, BarcodeFormat.UPC_A, BarcodeFormat.CODE_128, BarcodeFormat.QR_CODE]);
        hints.set(DecodeHintType.TRY_HARDER, true);

        const codeReader = new BrowserMultiFormatReader(hints);
        codeReaderRef.current = codeReader;

        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
                });

                if (!isMounted) {
                    stream.getTracks().forEach(t => t.stop());
                    return;
                }

                activeStream = stream;

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();

                    codeReader.decodeFromVideoDevice(undefined, videoRef.current, async (result, error) => {
                        if (result && !isProcessingRef.current && isMounted) {
                            isProcessingRef.current = true;
                            await handleAutoVerify(result.getText());
                            if (isMounted) isProcessingRef.current = false;
                        }
                    });
                }
            } catch (err) {
                if (isMounted) console.error("Camera error:", err);
            }
        };

        startCamera();

        return () => {
            isMounted = false;
            console.log('Cleaning up Recycling camera resources...');

            if (codeReaderRef.current) {
                try {
                    codeReaderRef.current.reset();
                } catch (e) {
                    console.log('Recycling CodeReader reset error:', e);
                }
            }

            if (activeStream) {
                activeStream.getTracks().forEach(track => {
                    track.stop();
                    console.log('Stopped active recycling stream track:', track.label);
                });
            }

            if (videoRef.current) {
                const stream = videoRef.current.srcObject;
                if (stream) {
                    stream.getTracks().forEach(track => track.stop());
                }
                videoRef.current.pause();
                videoRef.current.srcObject = null;
            }
        };
    }, [scanning, step]);

    const handleAutoVerify = async (code) => {
        setVerifying(true);
        // Simulate barcode processing and backend check
        await new Promise(r => setTimeout(r, 1000));

        const currentItemIdx = scannedItems.length;
        const itemToScan = emptyProducts.find(p => p.id === selectedItems[currentItemIdx]);

        if (itemToScan) {
            setScannedItems(prev => {
                const newItems = [...prev, itemToScan.id];
                if (newItems.length === selectedItems.length) {
                    setTimeout(() => {
                        setScanning(false);
                        setStep(3);
                    }, 500);
                }
                return newItems;
            });
            const user = await MockDB.getCurrentUser();
            if (user) {
                await MockDB.recycleItem(user.id, itemToScan.name);
            }
        }
        setVerifying(false);
    };

    const handleCapture = async () => {
        // Manual capture fallback if needed
        if (videoRef.current) {
            // Processing logic...
        }
    };

    return (
        <div className="min-h-screen pb-24 bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans transition-colors">
            <PageHeader title="Glow-Shield Recycling" />

            <main className="p-6">
                {/* Community Progress Snippet */}
                <div className="mb-8 p-4 bg-green-500/10 border border-green-500/30 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-green-500 mb-1">Community Impact</p>
                        <p className="text-lg font-bold">{communityProgress.totalRecycled} <span className="text-sm font-normal text-gray-400">Bottles Saved</span></p>
                    </div>
                    <div className="size-12 rounded-full border-2 border-green-500/30 flex items-center justify-center relative">
                        <span className="material-symbols-outlined text-green-500">eco</span>
                        <div className="absolute inset-0 border-2 border-green-500 rounded-full border-t-transparent animate-spin-slow"></div>
                    </div>
                </div>

                {step === 1 && (
                    <>
                        <p className="text-gray-400 mb-4">Select finished products to return.</p>
                        <div className="space-y-4 mb-8">
                            {emptyProducts.map(product => (
                                <div
                                    key={product.id}
                                    onClick={() => toggleItem(product.id)}
                                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${selectedItems.includes(product.id)
                                        ? 'bg-green-500/10 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.1)]'
                                        : 'bg-white/5 border-white/10 hover:border-white/20'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center border border-white/5">
                                            <Archive size={20} className="text-gray-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold">{product.name}</h3>
                                            <p className="text-xs text-gray-400">{product.brand} • {product.size}</p>
                                        </div>
                                    </div>
                                    {selectedItems.includes(product.id) && <CheckCircle className="text-green-500" />}
                                </div>
                            ))}
                        </div>

                        <button
                            disabled={selectedItems.length === 0}
                            onClick={() => setStep(2)}
                            className="w-full py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold shadow-lg shadow-green-900/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Verify Products (+25 Credits each)
                        </button>
                    </>
                )}

                {step === 2 && (
                    <div className="flex flex-col items-center text-center">
                        {!scanning ? (
                            <>
                                <div className="size-32 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                                    <Barcode size={48} className="text-green-500" />
                                </div>
                                <h2 className="text-xl font-bold mb-2">Scan-to-Verify</h2>
                                <p className="text-gray-400 mb-8 max-w-[280px]">Scan the product barcode to authenticate and earn your recycling rewards.</p>
                                <button
                                    onClick={handleStartScan}
                                    className="w-full py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
                                >
                                    <Camera size={20} /> Open Scanner
                                </button>
                            </>
                        ) : (
                            <div className="fixed inset-0 bg-black z-50 flex flex-col p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <button onClick={() => setScanning(false)} className="size-10 bg-white/10 rounded-full flex items-center justify-center"><ArrowLeft size={18} /></button>
                                    <span className="bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-white/70">VERIFYING {scannedItems.length + 1}/{selectedItems.length}</span>
                                    <div className="size-10"></div>
                                </div>

                                <div className="flex-1 relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 mb-8">
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="w-64 h-32 border-2 border-green-500/50 rounded-lg relative overflow-hidden">
                                            <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500 animate-scan"></div>
                                        </div>
                                    </div>
                                    {verifying && (
                                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                                            <Loader2 className="animate-spin text-green-500" size={32} />
                                            <p className="font-bold tracking-widest text-xs">PROCESSING BARCODE...</p>
                                        </div>
                                    )}
                                </div>

                                <div className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
                                    Align barcode within frame
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {step === 3 && (
                    <>
                        <div className="flex flex-col items-center text-center mb-8 bg-green-500/5 p-6 rounded-3xl border border-green-500/10">
                            <div className="size-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/20">
                                <CheckCircle size={32} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold mb-1">Products Verified!</h2>
                            <p className="text-sm text-green-500 font-bold mb-4">+{selectedItems.length * 25} Credits Added to Wallet</p>
                            <p className="text-xs text-gray-500">Helping the planet, one bottle at a time.</p>
                        </div>

                        <p className="text-gray-400 mb-4 text-sm font-bold uppercase tracking-widest">Select Return Method</p>
                        <div className="space-y-4 mb-8">
                            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer flex items-center gap-4 transition-all">
                                <div className="size-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                                    <MapPin className="text-green-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Drop-off Point</h3>
                                    <p className="text-xs text-gray-400">Find the nearest smart hub</p>
                                </div>
                            </div>
                            <div className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer flex items-center gap-4 transition-all">
                                <div className="size-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                                    <Truck className="text-blue-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Mail-in Return</h3>
                                    <p className="text-xs text-gray-400">Generate free shipping label</p>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/wallet')}
                            className="w-full py-4 bg-white text-black rounded-xl font-bold active:scale-95 transition-all shadow-xl"
                        >
                            View Wallet
                        </button>
                    </>
                )}
            </main>
        </div>
    );
};

export default Recycling;
