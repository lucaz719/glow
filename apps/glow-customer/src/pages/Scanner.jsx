import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MockDB } from '../services/MockDB'; // UPDATED: Use MockDB
import { useNavigate } from 'react-router-dom';
import { checkImpossibleTravel } from '../lib/security';
import { BrowserMultiFormatReader, DecodeHintType, BarcodeFormat } from '@zxing/library';
import { analyzeProductImage } from '../lib/gemini';

export default function Scanner({ user }) {
    const [imgSrc, setImgSrc] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [aiScanning, setAiScanning] = useState(false);
    const [scannedQuantity, setScannedQuantity] = useState("50");
    const [lastScannedCode, setLastScannedCode] = useState(null);
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const videoRef = useRef(null);
    const codeReaderRef = useRef(null);
    const scanningRef = useRef(false);
    const lastScannedCodeRef = useRef(null);

    // Use logged in user ID
    const USER_ID = user?.id || 'demo_user';

    // Initialize camera and barcode scanner
    useEffect(() => {
        let isMounted = true;
        let activeStream = null;

        const hints = new Map();
        const formats = [
            BarcodeFormat.QR_CODE,
            BarcodeFormat.DATA_MATRIX,
            BarcodeFormat.EAN_13,
            BarcodeFormat.EAN_8,
            BarcodeFormat.CODE_128,
            BarcodeFormat.CODE_39,
            BarcodeFormat.UPC_A,
            BarcodeFormat.UPC_E,
            BarcodeFormat.ITF,
            BarcodeFormat.RSS_14
        ];
        hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
        hints.set(DecodeHintType.TRY_HARDER, true);

        const codeReader = new BrowserMultiFormatReader(hints);
        codeReaderRef.current = codeReader;

        const startScanning = async () => {
            try {
                // Explicitly find the back camera
                const devices = await navigator.mediaDevices.enumerateDevices();
                if (!isMounted) return;

                const videoDevices = devices.filter(device => device.kind === 'videoinput');

                // Prefer devices with 'back' or 'environment' in their label
                const backCamera = videoDevices.find(device =>
                    device.label.toLowerCase().includes('back') ||
                    device.label.toLowerCase().includes('environment')
                ) || videoDevices[videoDevices.length - 1]; // Fallback to last device (usually back on phones)

                const deviceId = backCamera ? { exact: backCamera.deviceId } : undefined;

                // Request higher resolution for better barcode detection
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        deviceId,
                        facingMode: 'environment', // still useful as secondary hint
                        width: { ideal: 1920 },
                        height: { ideal: 1080 },
                        frameRate: { ideal: 30 }
                    },
                    audio: false
                });

                if (!isMounted) {
                    stream.getTracks().forEach(t => t.stop());
                    return;
                }

                activeStream = stream;

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();

                    // Start continuous decoding
                    codeReader.decodeFromVideoDevice(undefined, videoRef.current, (result, error) => {
                        if (result && !scanningRef.current && isMounted) {
                            const code = result.getText();
                            if (code && code !== lastScannedCodeRef.current) {
                                console.log('Barcode detected:', code);
                                handleAutoScan(code);
                            }
                        }
                    });
                }
            } catch (error) {
                console.error('Camera initialization error:', error);
                if (!isMounted) return;

                // Fallback to lower resolution if 1080p fails
                try {
                    const fallbackStream = await navigator.mediaDevices.getUserMedia({
                        video: { facingMode: 'environment' },
                        audio: false
                    });

                    if (!isMounted) {
                        fallbackStream.getTracks().forEach(t => t.stop());
                        return;
                    }

                    activeStream = fallbackStream;

                    if (videoRef.current) {
                        videoRef.current.srcObject = fallbackStream;
                        videoRef.current.play();
                    }
                } catch (e2) {
                    console.error('Camera fallback failed:', e2);
                }
            }
        };

        if (!imgSrc) {
            startScanning();
        }

        return () => {
            isMounted = false;
            console.log('Cleaning up Scanner camera resources...');

            // 1. Stop decoding first
            if (codeReaderRef.current) {
                try {
                    codeReaderRef.current.reset();
                } catch (e) {
                    console.log('CodeReader reset error:', e);
                }
            }

            // 2. Stop all tracks from the active stream
            if (activeStream) {
                activeStream.getTracks().forEach(track => {
                    track.stop();
                    console.log('Stopped active stream track:', track.label);
                });
            }

            // 3. Cleanup video element directly for safety
            if (videoRef.current) {
                const stream = videoRef.current.srcObject;
                if (stream) {
                    stream.getTracks().forEach(track => track.stop());
                }
                videoRef.current.pause();
                videoRef.current.srcObject = null;
            }
        };
    }, [imgSrc]); // Only re-run when imgSrc changes

    const handleAutoScan = async (code) => {
        if (scanningRef.current) return;

        setScanning(true);
        scanningRef.current = true;
        setLastScannedCode(code);
        lastScannedCodeRef.current = code;

        try {
            const scanResult = await MockDB.scanProduct(USER_ID, code);
            if (scanResult.success) {
                setResult({
                    status: 'verified',
                    message: scanResult.message,
                    brand: scanResult.product.brand,
                    productName: scanResult.product.name,
                    batchCode: scanResult.product.batchId
                });
            } else {
                setResult({
                    status: 'error',
                    message: scanResult.message,
                    brand: 'Unknown',
                    productName: 'Unknown',
                    batchCode: code
                });
            }
        } catch (e) {
            console.error('Scan processing error:', e);
            setResult({
                status: 'error',
                message: 'Processing failed',
                brand: 'Unknown',
                productName: 'Unknown',
                batchCode: code
            });
        } finally {
            setScanning(false);
            // Don't reset scanningRef.current immediately to prevent duplicate scans
            // of the same code in rapid succession. The reset() function or 
            // result modal closure will handle re-enabling if needed.
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                setImgSrc(reader.result);
                setScanning(true);

                try {
                    // Create an image element to decode the barcode
                    const img = new Image();
                    img.src = reader.result;

                    await new Promise((resolve) => {
                        img.onload = resolve;
                    });

                    // Use ZXing to decode the barcode from the image with same hints
                    const hints = new Map();
                    const formats = [
                        BarcodeFormat.QR_CODE,
                        BarcodeFormat.DATA_MATRIX,
                        BarcodeFormat.EAN_13,
                        BarcodeFormat.EAN_8,
                        BarcodeFormat.CODE_128,
                        BarcodeFormat.CODE_39,
                        BarcodeFormat.UPC_A,
                        BarcodeFormat.UPC_E,
                        BarcodeFormat.ITF,
                        BarcodeFormat.RSS_14
                    ];
                    hints.set(DecodeHintType.POSSIBLE_FORMATS, formats);
                    hints.set(DecodeHintType.TRY_HARDER, true);

                    const codeReader = new BrowserMultiFormatReader(hints);
                    const result = await codeReader.decodeFromImageElement(img);

                    if (result) {
                        const code = result.getText();
                        console.log('Barcode detected from image:', code);
                        setLastScannedCode(code);
                        lastScannedCodeRef.current = code;

                        // Verify the product
                        const scanResult = await MockDB.scanProduct(USER_ID, code);

                        if (scanResult.success) {
                            setResult({
                                status: 'verified',
                                message: scanResult.message,
                                brand: scanResult.product.brand,
                                productName: scanResult.product.name,
                                batchCode: scanResult.product.batchId
                            });
                        } else {
                            setResult({
                                status: 'error',
                                message: scanResult.message,
                                brand: 'Unknown',
                                productName: 'Unknown',
                                batchCode: code
                            });
                        }
                    } else {
                        throw new Error('ZXing detection failed');
                    }
                } catch (e) {
                    console.log('Barcode detection failed, attempting AI analysis...');
                    setAiScanning(true);

                    try {
                        const aiResult = await analyzeProductImage(reader.result);
                        console.log('AI Analysis result:', aiResult);

                        if (aiResult.status === 'verified' || aiResult.batchCode !== 'Not Visible' || aiResult.productName !== 'Unknown') {
                            const codeToVerify = aiResult.batchCode !== 'Not Visible' ? aiResult.batchCode : aiResult.productName;
                            const scanResult = await MockDB.scanProduct(USER_ID, codeToVerify);

                            if (scanResult.success) {
                                setResult({
                                    status: 'verified',
                                    message: 'DB Verified: ' + scanResult.message,
                                    brand: scanResult.product.brand,
                                    productName: scanResult.product.name,
                                    batchCode: scanResult.product.batchId
                                });
                            } else {
                                // Important: If not in DB, it is NOT verified success
                                setResult({
                                    status: 'error',
                                    message: `Product Identified: ${aiResult.productName} (Not in system)`,
                                    brand: aiResult.brand,
                                    productName: aiResult.productName,
                                    batchCode: aiResult.batchCode || 'N/A'
                                });
                            }
                        } else {
                            setResult({
                                status: 'error',
                                message: aiResult.message || 'AI could not identify this product.',
                                brand: aiResult.brand || 'Unknown',
                                productName: aiResult.productName || 'Unknown',
                                batchCode: 'N/A'
                            });
                        }
                    } catch (aiError) {
                        console.error('AI Analysis complete failure:', aiError);
                        setResult({
                            status: 'error',
                            message: 'Detection failed. Please ensure the label is clear.',
                            brand: 'Unknown',
                            productName: 'Unknown',
                            batchCode: 'N/A'
                        });
                    } finally {
                        setAiScanning(false);
                    }
                } finally {
                    setScanning(false);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddToPantry = async () => {
        const db = await MockDB.getDB();
        const user = db.users[USER_ID];
        if (user && result.product) {
            const item = user.pantry.find(p => p.productId === result.product.id);
            if (item) {
                item.totalQuantity = Number(scannedQuantity);
                item.initialQuantity = Number(scannedQuantity);
                await MockDB.saveDB(db);
            }
        }
        navigate('/pantry');
    };

    const reset = () => {
        setImgSrc(null);
        setResult(null);
        setLastScannedCode(null);
        lastScannedCodeRef.current = null;
        setScanning(false);
        scanningRef.current = false;
    };

    const videoConstraints = {
        facingMode: "environment"
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-background-dark font-sans text-white overflow-hidden relative">
            {/* Top AppBar */}
            <div className="relative z-10 w-full flex items-center bg-transparent p-4 pt-8 justify-between">
                <button onClick={() => navigate(-1)} className="text-white flex size-12 shrink-0 items-center justify-center rounded-full bg-zinc-800/40 backdrop-blur-md">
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
                            <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline />

                            {/* Verifying Overlay for Auto-Scan */}
                            {(scanning || aiScanning) && (
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center z-20">
                                    <span className="material-symbols-outlined text-4xl text-accent-gold animate-spin mb-4">progress_activity</span>
                                    <p className="text-accent-gold font-bold text-lg tracking-widest uppercase">
                                        {aiScanning ? 'Analyzing with AI...' : 'Verifying...'}
                                    </p>
                                </div>
                            )}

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
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        className="hidden"
                        accept="image/*"
                    />
                    <div className="bg-zinc-800/70 backdrop-blur-md rounded-full p-4 flex items-center justify-between shadow-2xl border border-white/10">
                        <button
                            onClick={() => fileInputRef.current.click()}
                            className="flex shrink-0 items-center justify-center rounded-full size-12 bg-white/10 text-white hover:bg-white/20 transition-colors"
                        >
                            <span className="material-symbols-outlined">image</span>
                        </button>

                        <button className="flex shrink-0 items-center justify-center rounded-full size-12 bg-white/10 text-white hover:bg-white/20 transition-colors">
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
                                <div className={`p - 3 rounded - 2xl ${result.status === 'verified' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'} `}>
                                    <span className="material-symbols-outlined text-3xl">
                                        {result.status === 'verified' ? 'verified' : 'error'}
                                    </span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white leading-tight">
                                        {result.status === 'verified' ? 'Authentic Product' : 'Verification Issue'}
                                    </h2>
                                    <p className={`text - sm ${result.status === 'verified' ? 'text-green-400' : 'text-red-400'} `}>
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
                            <div className="pt-2 border-t border-white/5">
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Total Quantity (ml/g)</label>
                                <input
                                    type="number"
                                    value={scannedQuantity}
                                    onChange={(e) => setScannedQuantity(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-lg font-black text-primary outline-none focus:ring-2 ring-primary/50"
                                    placeholder="Enter quantity"
                                />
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
