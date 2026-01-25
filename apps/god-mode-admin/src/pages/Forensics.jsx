import React from 'react';

export default function Forensics() {
    return (
        <div className="p-4 md:p-8 space-y-6 pb-24 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-3xl">shield_with_heart</span>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Forensic Panel</h1>
                </div>
                <div className="relative">
                    <span className="material-symbols-outlined text-white/70">notifications</span>
                    <span className="absolute -top-1 -right-1 flex size-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                        <span className="relative inline-flex rounded-full size-3 bg-danger"></span>
                    </span>
                </div>
            </div>

            {/* High Priority Queue */}
            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">High Priority Queue</h2>
                    <span className="text-[10px] font-medium bg-primary/20 text-primary px-2 py-0.5 rounded border border-primary/20">12 CASES PENDING</span>
                </div>
                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                    <CaseCard
                        id="GS-8829-XP"
                        title="Glow-Shield HydraSerum"
                        meta="Reported: 2h ago • London, UK"
                        risk={85}
                        active={true}
                    />
                    <CaseCard
                        id="GS-7712-AQ"
                        title="Night Repair Elixir"
                        meta="Reported: 5h ago • Berlin, DE"
                        risk={60}
                        icon="gpp_maybe"
                    />
                </div>
            </div>

            {/* Comparison Engine Interface */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/60">Forensic Comparison</h3>
                    <div className="flex gap-2">
                        <button className="p-1 rounded bg-white/5 text-white/60 hover:bg-white/10"><span className="material-symbols-outlined text-lg">zoom_in</span></button>
                        <button className="p-1 rounded bg-white/5 text-white/60 hover:bg-white/10"><span className="material-symbols-outlined text-lg">sync_alt</span></button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-0.5 bg-white/5 rounded-xl overflow-hidden border border-white/5">
                    {/* User Submission */}
                    <ImagePane
                        label="USER SUBMISSION"
                        labelColor="text-accent-orange border-accent-orange/30"
                        img="https://lh3.googleusercontent.com/aida-public/AB6AXuBfkpl5Z2wbASxK_Cq5u0wfCpdI2z5ecnk32N2yTS2IIJxCPv4QjhTDZiwaeRAOjBBvRV9X8PblkueZuaAoFL3rQspL7Jn2jsjHgL5YMurNDTxc4-XZSiErXIxIW8o45XkCqSqzNLQ3gUK8L0QC84TnlXzzm6_QhIruMUbnNFo5wwuVXbmZXpLobwLTGQgUhj56Qp3iN9Mp9x7wKid0HKpVJm6aY3AkqiWKnhuv1WKdwEYD6j54oScj-HyoMJEtqZJ4Qu_3o9zPiTpM"
                        meta={['ISO 400', 'GPS: 51.5074° N']}
                        position="left"
                    />
                    {/* Master Reference */}
                    <ImagePane
                        label="MASTER REFERENCE"
                        labelColor="text-primary border-primary/30"
                        img="https://lh3.googleusercontent.com/aida-public/AB6AXuCYw2jPPiKOSzodBvmaFWn5K2f8YxZBIIR8OVWSqOCxQyFggPnZ-1i4L7nIIdDJN75FVzOkjxpqwburKAvYIV1lLU57LbDxP8JzU6GadmAlZBc2xrryBTcV7az_GmWkgl5_qNXzLL3nn4RWqhGQ2p3o-wW5E16B3v7rU5a30VyGbk7SAVGo17ZIyZGhZtgUJct1rbeubfiYz9sv1cWkOVBXaGbHj5bubbP2nErd1tSbZfTrrlUHIOU_5NpU7KVWcnes1yYFTdHg70_r"
                        meta={['MFG REF: #993-PROD-2023']}
                        position="right"
                    />
                </div>
            </div>

            {/* Batch Code Validator Tool */}
            <div className="bg-card-dark rounded-xl border border-white/5 p-4">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Database Validation</span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-danger">
                        <span className="relative flex size-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                            <span className="relative inline-flex rounded-full size-2 bg-danger"></span>
                        </span>
                        MISMATCH DETECTED
                    </span>
                </div>

                <div className="flex items-center gap-4 bg-black/20 p-3 rounded-lg border border-white/5">
                    <div className="size-10 rounded bg-danger/10 flex items-center justify-center text-danger border border-danger/20">
                        <span className="material-symbols-outlined">barcode_scanner</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[10px] font-bold text-white/40 uppercase">Batch Code</p>
                        <p className="text-base font-bold font-mono tracking-wider text-white">GS-8829-XP</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-white/40 uppercase">Status</p>
                        <p className="text-xs font-bold text-danger uppercase">Unrecognized</p>
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                        <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Authentic Range</p>
                        <p className="text-xs font-medium text-white">GS-8800 to GS-8825</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                        <p className="text-[10px] text-white/40 uppercase font-bold mb-1">Facility Origin</p>
                        <p className="text-xs font-medium text-danger">Unknown (N/A)</p>
                    </div>
                </div>
            </div>

            {/* Action Footer */}
            <div className="max-w-md mx-auto grid grid-cols-5 gap-3 pt-6 border-t border-white/10">
                <button className="col-span-1 flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-xl py-3 hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-white/60">close</span>
                    <span className="text-[8px] font-bold mt-1 uppercase text-white/40">Dismiss</span>
                </button>
                <button className="col-span-1 flex flex-col items-center justify-center bg-accent-orange/10 border border-accent-orange/20 rounded-xl py-3 hover:bg-accent-orange/20 transition-colors">
                    <span className="material-symbols-outlined text-accent-orange">contact_support</span>
                    <span className="text-[8px] font-bold mt-1 uppercase text-accent-orange/80">Details</span>
                </button>
                <button className="col-span-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/30 active:scale-95 transition-transform hover:bg-cyan-600">
                    <span className="material-symbols-outlined font-bold">gavel</span>
                    <span className="uppercase tracking-widest text-sm">Confirm Counterfeit</span>
                </button>
            </div>
        </div>
    );
}

const CaseCard = ({ id, title, meta, risk, active, icon = "verified_user" }) => (
    <div className={`shrink-0 w-64 p-4 rounded-xl shadow-lg border transition-transform hover:scale-[1.02] cursor-pointer ${active ? 'bg-primary text-white shadow-primary/20 border-white/10' : 'bg-card-dark text-white/50 border-white/5'}`}>
        <div className="flex justify-between items-start mb-3">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${active ? 'border border-white/40' : 'border border-white/10'}`}>ID: {id}</span>
            <span className="material-symbols-outlined text-sm">{icon}</span>
        </div>
        <p className={`font-bold text-base mb-1 ${active ? 'text-white' : 'text-white/80'}`}>{title}</p>
        <p className={`text-xs mb-3 ${active ? 'text-white/70' : ''}`}>{meta}</p>
        <div className="flex items-center gap-2">
            <div className={`h-1.5 flex-1 rounded-full overflow-hidden ${active ? 'bg-white/20' : 'bg-white/5'}`}>
                <div className={`h-full ${active ? 'bg-white' : 'bg-primary/50'}`} style={{ width: `${risk}%` }}></div>
            </div>
            <span className={`text-[10px] font-bold ${active ? '' : 'text-white/40'}`}>{risk}% {active ? 'AUTH RISK' : 'RISK'}</span>
        </div>
    </div>
);

const ImagePane = ({ label, labelColor, img, meta, position }) => (
    <div className="relative aspect-[3/4] bg-neutral-900 group">
        <div className={`absolute top-2 z-10 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold border ${labelColor} ${position === 'right' ? 'right-2 text-right' : 'left-2'}`}>
            {label}
        </div>
        <div className="w-full h-full bg-cover bg-center opacity-90 group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${img}')` }}></div>
        <div className="absolute bottom-2 left-2 right-2">
            <div className={`bg-black/40 backdrop-blur-sm p-1.5 rounded text-[8px] font-mono text-white/60 flex ${position === 'right' ? 'justify-center' : 'justify-between'}`}>
                {meta.map((m, i) => <span key={i}>{m}</span>)}
            </div>
        </div>
    </div>
);
