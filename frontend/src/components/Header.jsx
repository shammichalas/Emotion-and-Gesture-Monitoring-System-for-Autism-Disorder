import React from 'react';
import { Activity } from 'lucide-react';

const Header = () => {
    return (
        <header className="mb-8 p-6 rounded-2xl bg-white/70 backdrop-blur-md shadow-lg border border-white/50 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Decorative gradient blob */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500" />

            <div className="flex items-center gap-3 z-10">
                <div className="p-3 bg-blue-600 rounded-xl text-white shadow-blue-300 shadow-md">
                    <Activity size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
                        Autism Behavior Monitor
                    </h1>
                    <p className="text-gray-500 font-medium text-sm tracking-wide uppercase">
                        Real-time Emotion & Gesture Analysis
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
