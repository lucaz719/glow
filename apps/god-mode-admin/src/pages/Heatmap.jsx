import React, { useEffect, useState } from 'react';
import { Map, AlertTriangle, ShieldCheck, Wifi, Maximize2, Crosshair } from 'lucide-react';
import { subscribeToScanLogs } from '../services/firestoreService';

export default function Heatmap() {
    const [alerts, setAlerts] = useState([]);
    const [points, setPoints] = useState([]);

    useEffect(() => {
        const unsubscribe = subscribeToScanLogs((logs) => {
            const formattedAlerts = logs.slice(0, 5).map(log => ({
                id: log.id,
                location: `${log.location?.lat.toFixed(2)}, ${log.location?.lng.toFixed(2)}`,
                message: `Scan detected: ${log.product} (${log.status})`,
                severity: log.status === 'verified' ? 'low' : 'high',
                timestamp: 'Just now'
            }));
            setAlerts(formattedAlerts);

            setPoints(logs.map(log => ({
                id: log.id,
                x: (log.location.lng + 180) * (800 / 360),
                y: (90 - log.location.lat) * (600 / 180),
                status: log.status
            })));
        });
        return () => unsubscribe();
    }, []);

    return (
        <div className="min-h-screen bg-black text-white pl-72 pr-0 py-0 overflow-hidden font-mono relative">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

            {/* Header Overlay */}
            <div className="absolute top-6 left-80 right-8 z-10 flex justify-between items-start pointer-events-none">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-widest flex items-center gap-4">
                        GLOBAL OVERSIGHT
                        <span className="text-xs bg-red-600/20 border border-red-500 text-red-500 px-2 py-1 rounded font-medium animate-pulse">LIVE FEED</span>
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Satellite tracking of anti-counterfeit scans.</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-black/80 backdrop-blur border border-white/10 p-3 rounded-lg text-xs text-gray-400">
                        <p>Active Nodes</p>
                        <p className="text-white text-lg font-bold">14,203</p>
                    </div>
                </div>
            </div>

            {/* Main Interactive Map */}
            <div className="w-full h-screen relative flex items-center justify-center bg-[#050505]">
                {/* Vintage CRT Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-red-900/5 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover opacity-10 filter invert contrast-125" />

                {/* Grid Overlay */}
                <div className="absolute inset-0 border-[20px] border-black/50 pointer-events-none z-20 rounded-3xl" />

                {/* Crosshairs */}
                <Crosshair className="absolute top-1/2 left-1/2 text-red-900/30 -translate-x-1/2 -translate-y-1/2" size={400} strokeWidth={0.5} />

                {/* Points */}
                <div className="relative w-[800px] h-[400px]">
                    {points.map((pt) => (
                        <div key={pt.id} className="absolute group" style={{ left: `${pt.x}px`, top: `${pt.y}px` }}>
                            {/* Radar Ping */}
                            <div className={`w-24 h-24 -ml-11 -mt-11 rounded-full border border-current opacity-0 animate-ping absolute ${pt.status === 'verified' ? 'text-green-500/20' : 'text-red-500/30'}`}></div>
                            {/* Dot */}
                            <div className={`w-2 h-2 rounded-full relative z-10 shadow-[0_0_10px_currentColor] cursor-pointer hover:scale-150 transition-transform ${pt.status === 'verified' ? 'bg-green-500 text-green-500' : 'bg-red-500 text-red-500'}`}></div>

                            {/* Hover Tooltip */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/20 p-2 rounded text-[10px] whitespace-nowrap z-50">
                                {pt.status.toUpperCase()}
                            </div>
                        </div>
                    ))}
                </div>

                {/* HUD Overlay - Alerts */}
                <div className="absolute bottom-8 right-8 w-96 bg-black/80 backdrop-blur-md border border-red-900/30 p-0 rounded-lg overflow-hidden">
                    <div className="bg-red-900/10 p-3 border-b border-red-900/20 flex justify-between items-center">
                        <span className="text-red-500 font-bold text-xs flex items-center gap-2">
                            <AlertTriangle size={12} /> THREAT DETECTION
                        </span>
                        <Wifi size={12} className="text-red-500/50" />
                    </div>
                    <ul className="divide-y divide-white/5">
                        {alerts.length === 0 && <li className="p-4 text-xs text-gray-600 text-center uppercase">Scanning...</li>}
                        {alerts.map((alert) => (
                            <li key={alert.id} className="p-3 hover:bg-white/5 transition-colors cursor-pointer group">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${alert.severity === 'high' ? 'bg-red-500 text-black' : 'bg-green-900 text-green-500'}`}>
                                        {alert.severity === 'high' ? 'CRITICAL' : 'VERIFIED'}
                                    </span>
                                    <span className="text-[10px] text-gray-600">{alert.timestamp}</span>
                                </div>
                                <p className="text-xs text-gray-300 font-medium group-hover:text-white">{alert.message}</p>
                                <p className="text-[10px] text-gray-600 mt-1 font-mono">{alert.location}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
