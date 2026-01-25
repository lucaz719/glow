import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function VendorOnboarding() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        businessName: '',
        businessType: '',
        taxId: '',
        licenseUploaded: false,
        integrationType: 'manual'
    });

    const nextStep = () => setStep(s => s + 1);
    const finish = () => navigate('/');

    return (
        <div className="min-h-screen bg-background-dark text-white p-8 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Artistic Background elements */}
            <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[50%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-5%] right-[-10%] w-[60%] h-[40%] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="max-w-2xl w-full relative z-10">
                {/* Branding */}
                <div className="text-center mb-12">
                    <span className="material-symbols-outlined text-primary text-5xl mb-4" style={{ fontVariationSettings: "'wght' 100" }}>
                        shield_with_heart
                    </span>
                    <h2 className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Glow-Shield</h2>
                    <h1 className="font-display text-2xl font-bold tracking-tight">Partner Onboarding</h1>
                </div>

                {/* Progress Bar (Skin Quiz Style) */}
                <div className="px-6 mb-12">
                    <div className="flex items-end justify-between mb-3">
                        <p className="text-gold text-[10px] font-bold tracking-widest uppercase">Step {step}/4</p>
                        <p className="text-primary/60 text-[10px] font-bold">{step * 25}% COMPLETE</p>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-primary/10 overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-gold rounded-full transition-all duration-700 ease-out"
                            style={{ width: `${step * 25}%` }}
                        />
                    </div>
                </div>

                <div className="glass-card p-10 rounded-[2rem] border-white/5 shadow-2xl mb-8 relative overflow-hidden">
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <div className="inline-block mb-4 p-3 rounded-full bg-primary/10">
                                <span className="material-symbols-outlined text-primary text-3xl">domain</span>
                            </div>
                            <h2 className="font-display text-white text-3xl font-bold leading-tight mb-2">Business Identity</h2>
                            <p className="text-zinc-500 mb-10 text-sm">Establish your official presence in the Glow-Shield ecosystem.</p>

                            <div className="space-y-8">
                                <div className="group">
                                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-2 tracking-widest group-focus-within:text-primary transition-colors">Legal Business Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary/50 outline-none transition-all font-medium placeholder:text-zinc-700"
                                        placeholder="e.g. Luminous Skincare Pro"
                                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-2 tracking-widest">Business Category</label>
                                    <select
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary/50 outline-none transition-all font-medium appearance-none cursor-pointer"
                                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                                    >
                                        <option value="" className="bg-zinc-900">Select Type</option>
                                        <option value="retail" className="bg-zinc-900">Premium Retailer</option>
                                        <option value="salon" className="bg-zinc-900">Salon & spa</option>
                                        <option value="brand" className="bg-zinc-900">Authorized Brand</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <div className="inline-block mb-4 p-3 rounded-full bg-primary/10">
                                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                            </div>
                            <h2 className="font-display text-white text-3xl font-bold leading-tight mb-2">Compliance</h2>
                            <p className="text-zinc-500 mb-10 text-sm">We maintain the highest standards of safety and authenticity.</p>

                            <div className="space-y-8">
                                <div
                                    className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                                    onClick={() => setFormData({ ...formData, licenseUploaded: true })}
                                >
                                    {formData.licenseUploaded ? (
                                        <div className="text-primary flex flex-col items-center animate-in zoom-in-75 duration-500">
                                            <span className="material-symbols-outlined text-5xl mb-2 fill-1">check_circle</span>
                                            <span className="font-display font-bold text-xl">Document Verified</span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center text-zinc-600 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined text-5xl mb-3">upload_file</span>
                                            <span className="text-xs font-bold uppercase tracking-widest">Tap to upload license</span>
                                        </div>
                                    )}
                                </div>
                                <div className="group">
                                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-2 tracking-widest">Global Tax ID / VAT</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary/50 outline-none font-mono"
                                        placeholder="TX-000-000-000"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <div className="inline-block mb-4 p-3 rounded-full bg-primary/10">
                                <span className="material-symbols-outlined text-primary text-3xl">settings_input_component</span>
                            </div>
                            <h2 className="font-display text-white text-3xl font-bold leading-tight mb-2">Sync Infrastructure</h2>
                            <p className="text-zinc-500 mb-10 text-sm">Choose how your catalog will securely sync with our ledger.</p>

                            <div className="grid grid-cols-2 gap-4">
                                <IntegrationCard
                                    label="Manual Ledger"
                                    icon="history_edu"
                                    selected={formData.integrationType === 'manual'}
                                    onClick={() => setFormData({ ...formData, integrationType: 'manual' })}
                                />
                                <IntegrationCard
                                    label="Shopify Pro"
                                    icon="store"
                                    selected={formData.integrationType === 'shopify'}
                                    onClick={() => setFormData({ ...formData, integrationType: 'shopify' })}
                                />
                                <IntegrationCard
                                    label="Web API"
                                    icon="code"
                                    selected={formData.integrationType === 'api'}
                                    onClick={() => setFormData({ ...formData, integrationType: 'api' })}
                                />
                                <IntegrationCard
                                    label="Legacy DB"
                                    icon="database"
                                    selected={formData.integrationType === 'woo'}
                                    onClick={() => setFormData({ ...formData, integrationType: 'woo' })}
                                />
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 text-center py-6">
                            <div className="relative inline-block mb-8">
                                <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-pulse" />
                                <div className="relative w-24 h-24 bg-white dark:bg-zinc-900 rounded-full flex items-center justify-center border border-primary/20 shadow-2xl">
                                    <span className="material-symbols-outlined text-5xl text-emerald-500 fill-1">task_alt</span>
                                </div>
                            </div>
                            <h2 className="font-display text-white text-3xl font-bold mb-4">Onboarding Complete</h2>
                            <p className="text-zinc-500 mb-10 text-sm leading-relaxed px-10">
                                Your Glow-Shield Partner application has been received. Our neural verification engine will review your credentials within 24 hours.
                            </p>

                            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 text-left">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                                    <p className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Partner Benefit</p>
                                </div>
                                <p className="text-xs text-zinc-400 leading-relaxed">You now have immediate access to the **Marketplace Sandbox** to begin minting your first luxury assets.</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex gap-4">
                    {step > 1 && step < 4 && (
                        <button
                            onClick={() => setStep(s => s - 1)}
                            className="w-20 flex items-center justify-center rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                    )}
                    <button
                        onClick={step === 4 ? finish : nextStep}
                        className="group relative flex-1 items-center justify-center overflow-hidden rounded-2xl h-16 bg-primary text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20"
                    >
                        <div className="relative z-10 flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm">
                            {step === 4 ? "Enter Console" : "Continue"}
                            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>
                </div>
            </div>
        </div>
    );
}

const IntegrationCard = ({ label, icon, selected, onClick }) => (
    <div
        onClick={onClick}
        className={`p-6 rounded-2xl border transition-all duration-500 group relative overflow-hidden ${selected ? 'bg-primary/10 border-primary/40' : 'bg-white/5 border-white/5 hover:border-white/10'
            }`}
    >
        <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center transition-all duration-500 ${selected ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-zinc-800 text-zinc-500 group-hover:text-primary'}`}>
            <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        <p className={`font-bold text-sm tracking-wide ${selected ? 'text-white' : 'text-zinc-500'}`}>{label}</p>
        {selected && (
            <div className="absolute top-2 right-2">
                <span className="material-symbols-outlined text-primary text-lg fill-1">check_circle</span>
            </div>
        )}
    </div>
);
