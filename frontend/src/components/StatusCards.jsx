import React from 'react';
import { Sun, AlertTriangle, ShieldCheck } from 'lucide-react';

const StatusCards = ({ data }) => {

    // Logic for Behavioral State
    const isPositive = data.behavior.includes("Engaging") || data.behavior.includes("Interested") || data.behavior.includes("Observing");
    const isAlert = data.behavior.includes("Distress") || data.behavior.includes("Aggressive") || data.behavior.includes("Anxiety");

    // Dynamic Styles for Behavior Display
    const behaviorBg = isAlert ? "bg-gradient-to-r from-red-600 to-red-800" : "bg-gradient-to-r from-green-500 to-green-700";
    const behaviorIcon = isAlert ? <AlertTriangle size={48} className="text-white animate-pulse" /> : <Sun size={48} className="text-yellow-300 animate-spin-slow" />;

    return (
        <div className="flex flex-col gap-4">
            {/* Behavioral State Card */}
            <div className="bg-[#1E293B] p-1 rounded-lg shadow-lg border border-[#334155]">
                <h3 className="text-center text-white font-bold mb-1 m-2">Current Behavioral State</h3>
                <div className={`${behaviorBg} rounded-md p-6 flex items-center justify-center gap-4 shadow-inner`}>
                    <h2 className="text-3xl font-bold text-white drop-shadow-md pb-2 pt-2">{data.behavior}</h2>
                    {behaviorIcon}
                </div>
            </div>

            {/* Alert Status Card */}
            <div className="bg-[#1E293B] p-1 rounded-lg shadow-lg border border-[#334155]">
                <h3 className="text-center text-red-200 font-bold mb-1 m-2">Alert Status</h3>
                <div className={`bg-gradient-to-r from-red-900 to-red-950 border border-red-700 rounded-md p-4 flex items-center justify-center gap-3`}>
                    {isAlert ? (
                        <>
                            <AlertTriangle className="text-red-500" />
                            <span className="text-red-100 font-bold text-lg">ALERT: Intervation Support Needed</span>
                        </>
                    ) : (
                        <>
                            <ShieldCheck className="text-green-500" />
                            <span className="text-gray-300 font-bold text-lg">No Alerts - Behavior Normal</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StatusCards;
