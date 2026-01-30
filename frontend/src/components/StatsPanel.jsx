import React from 'react';
import { Heart, AlertTriangle, Play, Smile, Box } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis } from 'recharts';

const StatsPanel = ({ data, history }) => {

    const getStatusStyle = (status) => {
        if (status.includes("Distress") || status.includes("Aggression") || status.includes("Anxious")) {
            return {
                bg: "bg-gradient-to-br from-red-500 to-orange-500",
                icon: <AlertTriangle size={40} className="text-white" />,
                shadow: "shadow-red-200"
            };
        }
        if (status.includes("Engaging") || status.includes("Positive")) {
            return {
                bg: "bg-gradient-to-br from-green-400 to-emerald-600",
                icon: <Heart size={40} className="text-white" />,
                shadow: "shadow-green-200"
            };
        }
        return {
            bg: "bg-gradient-to-br from-blue-500 to-indigo-600",
            icon: <Box size={40} className="text-white" />, // Placeholder icon
            shadow: "shadow-blue-200"
        };
    };

    const style = getStatusStyle(data.behavior);

    return (
        <div className="space-y-6 flex flex-col h-full">

            {/* Primary Status Card */}
            <div className={`rounded-3xl p-8 text-white shadow-2xl transition-all duration-500 transform hover:scale-[1.02] ${style.bg} ${style.shadow} relative overflow-hidden`}>
                {/* Background shapes */}
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-20 rounded-full blur-xl"></div>
                <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-black opacity-10 rounded-full blur-xl"></div>

                <div className="relative z-10 flex justify-between items-start">
                    <div>
                        <p className="text-blue-100 font-bold tracking-widest text-xs uppercase mb-1">Detected State</p>
                        <h2 className="text-4xl font-extrabold leading-tight">{data.behavior}</h2>
                    </div>
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/20">
                        {style.icon}
                    </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/20 flex gap-4">
                    <div className="text-center">
                        <p className="text-xs text-blue-100 uppercase font-semibold">Confidence</p>
                        <p className="text-xl font-bold">High</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-blue-100 uppercase font-semibold">Priority</p>
                        <p className="text-xl font-bold">
                            {data.behavior.includes("Distress") ? "Immediate" : "Normal"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Grid for Details */}
            <div className="grid grid-cols-2 gap-4">
                {/* Emotion Card */}
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/50 hover:bg-white/80 transition-colors">
                    <div className="flex items-center gap-3 mb-2 text-purple-600">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <Smile size={20} />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wide">Emotion</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{data.emotion}</p>
                </div>

                {/* Gesture Card */}
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/50 hover:bg-white/80 transition-colors">
                    <div className="flex items-center gap-3 mb-2 text-amber-600">
                        <div className="p-2 bg-amber-100 rounded-lg">
                            <Play size={20} className="rotate-90" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wide">Gesture</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{data.gesture}</p>
                </div>
            </div>

            {/* Chart Area */}
            <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/50 flex-1 min-h-[200px] flex flex-col">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Activity Trend</h3>
                <div className="flex-1 w-full min-h-[150px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
    );
};

export default StatsPanel;
