import React from 'react';
import { Hand, ThumbsUp, User } from 'lucide-react';

const GesturePanel = ({ currentGesture }) => {

    // Highlight logic
    const g = currentGesture || "";
    const isFlapping = g.includes("Waving") || g.includes("Flapping");
    const isClapping = g.includes("Clapping"); // We don't have Clapping in backend yet, but Waving covers it mostly

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            {/* Gestures Area */}
            <div className="bg-[#1E293B] p-4 rounded-xl shadow-lg border border-[#334155] flex flex-col justify-center">
                <h3 className="text-white font-bold mb-4 text-center border-b border-gray-600 pb-2">Detected Gestures</h3>
                <div className="flex justify-around items-center">
                    <div className={`flex flex-col items-center gap-2 ${isFlapping ? "opacity-100 scale-110" : "opacity-30"}`}>
                        <Hand size={40} className="text-yellow-400 rotate-12" />
                        <span className="text-gray-300 text-xs font-bold">Hand Flapping</span>
                    </div>
                    <div className={`flex flex-col items-center gap-2 ${g.includes("Point") ? "opacity-100 scale-110" : "opacity-30"}`}>
                        {/* Pseudo Pointing Icon */}
                        <ThumbsUp size={40} className="text-orange-400 -rotate-90" />
                        <span className="text-gray-300 text-xs font-bold">Pointing</span>
                    </div>
                    <div className={`flex flex-col items-center gap-2 ${g === "None" ? "opacity-100" : "opacity-30"}`}>
                        <User size={40} className="text-blue-400" />
                        <span className="text-gray-300 text-xs font-bold">No Gesture</span>
                    </div>
                </div>
            </div>

            {/* Session Summary */}
            <div className="bg-[#1E293B] p-4 rounded-xl shadow-lg border border-[#334155]">
                <h3 className="text-white font-bold mb-2 text-center border-b border-gray-600 pb-2">Session Summary</h3>
                <div className="space-y-3">
                    <div className="bg-slate-700/50 p-2 rounded flex justify-between px-4">
                        <span className="text-gray-300 font-semibold">Calm Periods:</span>
                        <span className="text-white font-bold">12 mins</span>
                    </div>
                    <div className="bg-slate-700/50 p-2 rounded flex justify-between px-4">
                        <span className="text-gray-300 font-semibold">Anxious Episodes:</span>
                        <span className="text-white font-bold">2</span>
                    </div>
                    <div className="bg-slate-700/50 p-2 rounded flex justify-between px-4">
                        <span className="text-gray-300 font-semibold">Positive Interactions:</span>
                        <span className="text-white font-bold">8</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GesturePanel;
