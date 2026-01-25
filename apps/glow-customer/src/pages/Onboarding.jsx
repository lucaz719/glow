import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { ChevronRight, Droplets, Sun, Activity, Shield, Camera, Layers, Palette, CheckCircle } from 'lucide-react';

export default function Onboarding() {
    const { toggleTheme, isDark } = useTheme();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        theme: isDark ? 'noir' : 'rose',
        skinType: '',
        concerns: [],
        routineComplexity: '',
        photoUploaded: false
    });

    const updateData = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleThemeSelect = (selectedTheme) => {
        updateData('theme', selectedTheme);
        // Map 'noir' to Dark, others to Light for this demo
        if (selectedTheme === 'noir' && !isDark) toggleTheme();
        if (selectedTheme !== 'noir' && isDark) toggleTheme();
    };

    const nextStep = () => setStep(s => s + 1);

    const finishOnboarding = async () => {
        console.log("Saving V1.0 Profile:", formData);
        const uid = 'im_a_simulated_user_' + Date.now();
        localStorage.setItem('glow_user_id', uid);
        navigate('/');
    };

    return (
        <div className="flex flex-col min-h-screen p-6 relative overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-500">
            {/* Background Ambience */}
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-20 ${isDark ? 'bg-orange-500' : 'bg-pink-500'}`} />

            <div className="flex-1 z-10 flex flex-col justify-center">

                {/* Progress Bar */}
                <div className="flex gap-2 mb-8">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= step ? (isDark ? 'bg-orange-500' : 'bg-pink-500') : 'bg-gray-800'}`} />
                    ))}
                </div>

                <div className="mb-8 animate-in slide-in-from-right duration-500">

                    {step === 1 && (
                        <>
                            <h1 className="text-4xl font-bold mb-2">Choose Your Vibe</h1>
                            <p className="text-gray-400 mb-8">Select a theme that matches your style.</p>

                            <div className="space-y-4">
                                <SelectionCard
                                    label="Radiant Rose"
                                    sub="Soft pinks, gold accents, floral"
                                    icon={Palette}
                                    selected={formData.theme === 'rose'}
                                    onClick={() => handleThemeSelect('rose')}
                                    activeColor="bg-pink-500"
                                />
                                <SelectionCard
                                    label="Industrial Noir"
                                    sub="Dark grays, metallic, sharp"
                                    icon={Palette}
                                    selected={formData.theme === 'noir'}
                                    onClick={() => handleThemeSelect('noir')}
                                    activeColor="bg-orange-500"
                                />
                                <SelectionCard
                                    label="Neutral Clean"
                                    sub="Whites, sage greens, balanced"
                                    icon={Palette}
                                    selected={formData.theme === 'neutral'}
                                    onClick={() => handleThemeSelect('neutral')}
                                    activeColor="bg-emerald-500"
                                />
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h1 className="text-4xl font-bold mb-2">Skin Type?</h1>
                            <p className="text-gray-400 mb-8">How does your skin feel by midday?</p>

                            <div className="space-y-4">
                                <SelectionCard
                                    label="Oily"
                                    sub="Shiny, prone to breakouts"
                                    icon={Droplets}
                                    selected={formData.skinType === 'oily'}
                                    onClick={() => updateData('skinType', 'oily')}
                                />
                                <SelectionCard
                                    label="Dry"
                                    sub="Tight, flaky, rough"
                                    icon={Sun}
                                    selected={formData.skinType === 'dry'}
                                    onClick={() => updateData('skinType', 'dry')}
                                />
                                <SelectionCard
                                    label="Combination"
                                    sub="Oily T-zone, dry cheeks"
                                    icon={Activity}
                                    selected={formData.skinType === 'combo'}
                                    onClick={() => updateData('skinType', 'combo')}
                                />
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h1 className="text-4xl font-bold mb-2">Primary Goals?</h1>
                            <p className="text-gray-400 mb-8">Select up to 3 concerns.</p>

                            <div className="space-y-4">
                                {['Clear Acne', 'Reduce Aging', 'Brighten & Glow', 'Hydration', 'Sensitivity'].map(concern => (
                                    <SelectionCard
                                        key={concern}
                                        label={concern}
                                        icon={Shield}
                                        selected={formData.concerns.includes(concern)}
                                        onClick={() => {
                                            const newConcerns = formData.concerns.includes(concern)
                                                ? formData.concerns.filter(c => c !== concern)
                                                : [...formData.concerns, concern];
                                            updateData('concerns', newConcerns);
                                        }}
                                    />
                                ))}
                            </div>
                        </>
                    )}

                    {step === 4 && (
                        <>
                            <h1 className="text-4xl font-bold mb-2">Routine Level?</h1>
                            <p className="text-gray-400 mb-8">How much time do you have?</p>

                            <div className="space-y-4">
                                <SelectionCard
                                    label="Minimalist"
                                    sub="Cleanser + Moisturizer (2 steps)"
                                    icon={Layers}
                                    selected={formData.routineComplexity === 'minimal'}
                                    onClick={() => updateData('routineComplexity', 'minimal')}
                                />
                                <SelectionCard
                                    label="Dedicated"
                                    sub="The full 5-step ritual"
                                    icon={Layers}
                                    selected={formData.routineComplexity === 'dedicated'}
                                    onClick={() => updateData('routineComplexity', 'dedicated')}
                                />
                            </div>
                        </>
                    )}

                    {step === 5 && (
                        <>
                            <h1 className="text-4xl font-bold mb-2">Baseline Scan</h1>
                            <p className="text-gray-400 mb-8">Take a photo to track your progress.</p>

                            <div className="border-2 border-dashed border-gray-700 rounded-2xl h-64 flex flex-col items-center justify-center bg-gray-900/50 mb-4" onClick={() => updateData('photoUploaded', true)}>
                                {formData.photoUploaded ? (
                                    <div className="text-green-500 flex flex-col items-center">
                                        <CheckCircle size={48} className="mb-2" />
                                        <span className="font-bold">Photo Uploaded!</span>
                                    </div>
                                ) : (
                                    <div className="text-gray-500 flex flex-col items-center">
                                        <Camera size={48} className="mb-2" />
                                        <span className="font-bold">Tap to Upload</span>
                                    </div>
                                )}
                            </div>
                            <p className="text-xs text-gray-500 text-center">Your photos are private and encrypted.</p>
                        </>
                    )}

                </div>
            </div>

            <button
                onClick={step === 5 ? finishOnboarding : nextStep}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all ${theme.id === 'noir'
                    ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/20'
                    : 'bg-pink-600 hover:bg-pink-500 text-white shadow-lg shadow-pink-900/20'
                    }`}
            >
                {step === 5 ? "Start Journey" : "Continue"} <ChevronRight />
            </button>
        </div>
    );
}

function SelectionCard({ label, sub, icon: Icon, selected, onClick }) {
    const { theme } = useTheme();
    const isNoir = theme.id === 'noir';

    return (
        <div
            onClick={onClick}
            className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all duration-300 ${selected
                ? (isNoir ? 'bg-orange-500/10 border-orange-500' : 'bg-pink-500/10 border-pink-500')
                : 'bg-gray-900 border-gray-800 hover:border-gray-700'
                }`}
        >
            <div className={`p-2 rounded-full ${selected ? (isNoir ? 'bg-orange-500 text-black' : 'bg-pink-500 text-white') : 'bg-gray-800 text-gray-500'}`}>
                <Icon size={20} />
            </div>
            <div>
                <h3 className={`font-bold ${selected ? 'text-white' : 'text-gray-300'}`}>{label}</h3>
                {sub && <p className="text-xs text-gray-500">{sub}</p>}
            </div>
            {selected && <div className={`ml-auto w-3 h-3 rounded-full ${isNoir ? 'bg-orange-500' : 'bg-pink-500'}`} />}
        </div>
    );
}
