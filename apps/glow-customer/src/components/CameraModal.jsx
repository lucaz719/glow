import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, Check, RefreshCw, Smartphone } from 'lucide-react';

export default function CameraModal({ onCapture, onClose }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [capturedImage, setCapturedImage] = useState(null);
    const [error, setError] = useState(null);

    const streamRef = useRef(null);

    useEffect(() => {
        let isMounted = true;

        const startCameraSafe = async () => {
            try {
                const newStream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'user' },
                    audio: false
                });

                if (!isMounted) {
                    newStream.getTracks().forEach(track => track.stop());
                    return;
                }

                setStream(newStream);
                streamRef.current = newStream;
                if (videoRef.current) {
                    videoRef.current.srcObject = newStream;
                }
            } catch (err) {
                if (isMounted) {
                    console.error("Camera access error:", err);
                    setError("Could not access camera. Please check permissions.");
                }
            }
        };

        startCameraSafe();

        return () => {
            isMounted = false;
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    // Re-attach stream when remounting video component (e.g. after retake)
    useEffect(() => {
        if (!capturedImage && videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
        }
    }, [capturedImage]);

    const takePhoto = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');

        // Flip horizontally for natural selfie look
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(dataUrl);
    };

    const handleProceed = () => {
        if (capturedImage) {
            onCapture(capturedImage);
        }
    };

    const retake = () => {
        setCapturedImage(null);
    };

    return (
        <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center animate-in fade-in duration-300">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
                <h2 className="text-white font-black text-xl tracking-tighter shadow-sm flex items-center gap-2">
                    <Smartphone size={20} className="text-primary" />
                    Skin Selfie
                </h2>
                <button onClick={onClose} className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white">
                    <X size={24} />
                </button>
            </div>

            {/* Viewport */}
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {!capturedImage ? (
                    <>
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover transform -scale-x-100"
                        />
                        {/* Overlay Guide */}
                        <div className="absolute inset-0 border-[60px] border-black/40 flex items-center justify-center pointer-events-none">
                            <div className="w-full h-full border-2 border-dashed border-primary/50 rounded-3xl" />
                        </div>
                    </>
                ) : (
                    <img
                        src={capturedImage}
                        alt="Captured"
                        className="w-full h-full object-cover"
                    />
                )}

                {error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-8 text-center text-red-400">
                        <p className="font-bold">{error}</p>
                    </div>
                )}
            </div>

            {/* Canvas for capturing (hidden) */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-10 flex justify-center items-center gap-8 bg-gradient-to-t from-black/80 to-transparent z-10">
                {!capturedImage ? (
                    <button
                        onClick={takePhoto}
                        className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform"
                    >
                        <div className="w-16 h-16 border-4 border-black/10 rounded-full flex items-center justify-center">
                            <Camera size={32} className="text-black" />
                        </div>
                    </button>
                ) : (
                    <div className="flex gap-4 w-full max-w-xs">
                        <button
                            onClick={retake}
                            className="flex-1 py-4 px-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white font-bold flex items-center justify-center gap-2"
                        >
                            <RefreshCw size={20} /> Retake
                        </button>
                        <button
                            onClick={handleProceed}
                            className="flex-1 py-4 px-6 bg-primary rounded-2xl text-white font-black flex items-center justify-center gap-2 shadow-xl shadow-primary/20"
                        >
                            <Check size={20} /> Proceed
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
