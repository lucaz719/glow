import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageHeader({ title, rightElement }) {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-50 glass-header px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-full hover:bg-primary/10 transition-colors text-slate-600 dark:text-slate-300"
                >
                    <ArrowLeft size={24} />
                </button>
                <h2 className="font-display text-lg font-bold tracking-tight dark:text-white">
                    {title}
                </h2>
            </div>
            {rightElement && (
                <div className="flex items-center">
                    {rightElement}
                </div>
            )}
        </header>
    );
}
