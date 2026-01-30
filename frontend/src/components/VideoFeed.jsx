import React from 'react';
import { Camera } from 'lucide-react';

const VideoFeed = () => {
    return (
        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 overflow-hidden flex flex-col h-full">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                    <Camera className="text-indigo-500" size={24} />
                    Live Feed
                </h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-500 text-xs font-bold uppercase rounded-full border border-red-100 animate-pulse">
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    Live
                </div>
            </div>

            <div className="relative flex-1 bg-black w-full flex items-center justify-center p-0">
                {/* Helper grid for visual tech feel */}
                <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-4 grid-rows-4">
                    <div className="border-r border-b border-white"></div>
                    <div className="border-r border-b border-white"></div>
                    <div className="border-r border-b border-white"></div>
                    <div className="border-b border-white"></div>
                </div>

                <img
                    src="http://localhost:5000/video_feed"
                    alt="System Video Stream"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-3 bg-gray-50 flex justify-between text-xs text-gray-400 font-mono">
                <span>SOURCE: WEBCAM_0</span>
                <span>RES: 640x480</span>
                <span>LATENCY: 32ms</span>
            </div>
        </div>
    );
};

export default VideoFeed;
