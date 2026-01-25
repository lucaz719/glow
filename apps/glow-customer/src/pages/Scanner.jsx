import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { analyzeProductImage } from '../lib/gemini';
import { addToPantry, logScanAttempt } from '../services/firestoreService';
import { useNavigate } from 'react-router-dom';
import { checkImpossibleTravel } from '../lib/security';

export default function Scanner() {
    const webcamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null);
    const navigate = useNavigate();

    const handleAddToPantry = async () => {
        if (result) {
            await addToPantry(result);
            navigate('/pantry');
        }
    };

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
        simulateScan(imageSrc);
    }, [webcamRef]);

    const simulateScan = async (image) => {
        setScanning(true);
        try {
            // Security Check
            const securityCheck = await checkImpossibleTravel();
            if (!securityCheck.safe) {
                throw new Error(`Security Alert: ${securityCheck.reason}`);
            }

            const result = await analyzeProductImage(image);
            setResult(result);
            logScanAttempt({
                status: result.status,
                product: result.productName,
                brand: result.brand,
                batch: result.batchCode
            });
        } catch (e) {
            console.error(e);
            setResult({
                status: 'error',
                message: e.message || 'Analysis failed. Please try again.',
                brand: 'Unknown',
                productName: 'Unknown',
                batchCode: 'N/A'
            });
        } finally {
            setScanning(false);
        }
    };

    const reset = () => {
        setImgSrc(null);
        setResult(null);
    };

    const videoConstraints = {
        facingMode: "environment"
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-background-dark font-sans text-white overflow-hidden relative">
            {/* Top AppBar */}
            <div className="relative z-10 w-full flex items-center bg-transparent p-4 pt-8 justify-between">
                <button onClick={() => navigate('/')} className="text-white flex size-12 shrink-0 items-center justify-center rounded-full bg-zinc-800/40 backdrop-blur-md">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h2 className="font-display text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Product Verification</h2>
            </div>

            {/* Main Scanning Frame */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full px-8 flex-1">
                {!imgSrc ? (
                    <>
                        <div className="mb-8">
                            <h3 className="font-display text-white tracking-wide text-2xl font-bold leading-tight text-center drop-shadow-lg">
                                Align batch code within the frame
                            </h3>
                            <p className="text-white/60 text-xs text-center mt-2 tracking-widest uppercase">Searching for code...</p>
                        </div>

                        <div className="relative w-full aspect-[3/4] max-w-sm rounded-xl overflow-hidden border-2 border-accent-gold/40 shadow-[0_0_40px_rgba(197,160,89,0.2)]">
                            <Webcam
                                audio={false}
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                videoConstraints={videoConstraints}
                                className="w-full h-full object-cover"
                            />

                            {/* Frame Corners */}
                            <div className="absolute top-0 left-0 size-8 border-t-4 border-l-4 border-accent-gold rounded-tl-xl"></div>
                            <div className="absolute top-0 right-0 size-8 border-t-4 border-r-4 border-accent-gold rounded-tr-xl"></div>
                            <div className="absolute bottom-0 left-0 size-8 border-b-4 border-l-4 border-accent-gold rounded-bl-xl"></div>
                            <div className="absolute bottom-0 right-0 size-8 border-b-4 border-r-4 border-accent-gold rounded-br-xl"></div>

                            {/* Scanning Line */}
                            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-accent-gold to-transparent shadow-[0_0_15px_#c5a059] animate-scan"></div>

                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <span className="text-accent-gold/40 material-symbols-outlined text-6xl">qr_code_scanner</span>
                            </div>
                        </div>

                        <button className="mt-6 flex items-center gap-2 text-accent-gold text-sm font-medium tracking-wide border-b border-accent-gold/30 pb-1">
                            <span className="material-symbols-outlined text-sm">help</span>
                            Where is my batch code?
                        </button>
                    </>
                ) : (
                    <div className="relative w-full aspect-[3/4] max-w-sm rounded-xl overflow-hidden shadow-2xl">
                        <img src={imgSrc} alt="Captured" className="w-full h-full object-cover" />
                        {scanning && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                                <span className="material-symbols-outlined text-4xl text-primary animate-spin mb-4">progress_activity</span>
                                <p className="text-primary font-semibold text-lg tracking-wide">Analyzing...</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Controls Section */}
            {!imgSrc && (
                <div className="relative z-10 w-full px-6 pb-24 flex flex-col gap-6">
                    <div className="bg-zinc-800/70 backdrop-blur-md rounded-full p-4 flex items-center justify-between shadow-2xl border border-white/10">
                        <button className="flex shrink-0 items-center justify-center rounded-full size-12 bg-white/10 text-white hover:bg-white/20 transition-colors">
                            <span className="material-symbols-outlined">image</span>
                        </button>

                        <div className="relative">
                            <button onClick={capture} className="flex shrink-0 items-center justify-center rounded-full size-20 bg-primary shadow-[0_0_20px_rgba(210,70,126,0.4)] border-4 border-background-dark active:scale-95 transition-transform z-10 relative">
                                <span className="material-symbols-outlined text-white text-4xl">photo_camera</span>
                            </button>
                            <div className="absolute inset-0 rounded-full animate-ping bg-primary/20"></div>
                        </div>

                        <button className="flex shrink-0 items-center justify-center rounded-full size-12 bg-white/10 text-white hover:bg-primary/20 transition-colors">
                            <span className="material-symbols-outlined">flashlight_on</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Result Modal */}
            {!scanning && result && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="w-full max-w-md bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
                        <div className="w-12 h-1 bg-zinc-700 rounded-full mx-auto mb-6" />

                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-2xl ${result.status === 'verified' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    <span className="material-symbols-outlined text-3xl">
                                        {result.status === 'verified' ? 'verified' : 'error'}
                                    </span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white leading-tight">
                                        {result.status === 'verified' ? 'Authentic Product' : 'Verification Issue'}
                                    </h2>
                                    <p className={`text-sm ${result.status === 'verified' ? 'text-green-400' : 'text-red-400'}`}>
                                        {result.message}
                                    </p>
                                </div>
                            </div>
                            <button onClick={reset} className="p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-white">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="bg-zinc-800/50 rounded-xl p-4 mb-6 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Brand</span>
                                <span className="font-medium text-white">{result.brand}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Product</span>
                                <span className="font-medium text-white">{result.productName}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Batch ID</span>
                                <span className="font-mono text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded">{result.batchCode}</span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={reset} className="flex-1 py-3.5 px-4 rounded-xl font-medium bg-zinc-800 hover:bg-zinc-700 text-white transition-colors">
                                Scan Again
                            </button>
                            {result.status === 'verified' && (
                                <button onClick={handleAddToPantry} className="flex-1 py-3.5 px-4 rounded-xl font-medium bg-gradient-to-r from-primary to-rose-600 hover:from-rose-500 hover:to-rose-400 text-white shadow-lg shadow-primary/20 transition-all font-semibold tracking-wide">
                                    Add to Pantry
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 z-40 w-full bg-background-dark/80 backdrop-blur-xl border-t border-white/10 pb-4 pt-4">
                <div className="flex gap-2 px-4 justify-between h-14">
                    <button onClick={() => navigate('/')} className="flex flex-1 flex-col items-center justify-end gap-1 text-white/40">
                        <span className="material-symbols-outlined">home</span>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Home</p>
                    </button>
                    <button onClick={() => navigate('/scan')} className="flex flex-1 flex-col items-center justify-end gap-1 text-primary">
                        <span className="material-symbols-outlined font-variation-fill">barcode_scanner</span>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Scan</p>
                    </button>
                    <button onClick={() => navigate('/pantry')} className="flex flex-1 flex-col items-center justify-end gap-1 text-white/40">
                        <span className="material-symbols-outlined">inventory_2</span>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Pantry</p>
                    </button>
                    <button onClick={() => navigate('/profile')} className="flex flex-1 flex-col items-center justify-end gap-1 text-white/40">
                        <span className="material-symbols-outlined">person</span>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Profile</p>
                    </button>
                </div>
            </div>
        </div>
    );
}
