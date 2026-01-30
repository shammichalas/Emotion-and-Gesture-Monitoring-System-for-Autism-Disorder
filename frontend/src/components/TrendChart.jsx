import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TrendChart = ({ history }) => {
    return (
        <div className="bg-[#1E293B] p-4 rounded-xl shadow-lg border border-[#334155] h-full flex flex-col">
            <h3 className="text-white font-bold mb-4 border-b border-gray-600 pb-2">Emotion Trend Over Time</h3>
            <div className="flex-1 w-full min-h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        {/* Hide X Axis labels for clean look, just show grid */}
                        <XAxis dataKey="name" tick={false} />
                        <YAxis tick={{ fill: '#94A3B8' }} domain={[0.4, 0.4]} hide={true} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        {/* Lines matching the user image colors */}
                        <Line type="monotone" dataKey="Happy" stroke="#FACC15" strokeWidth={3} dot={false} />{/* Yellow */}
                        <Line type="monotone" dataKey="Sad" stroke="#3B82F6" strokeWidth={3} dot={false} />{/* Blue */}
                        <Line type="monotone" dataKey="Angry" stroke="#EF4444" strokeWidth={3} dot={false} />{/* Red */}
                        <Line type="monotone" dataKey="Fear" stroke="#A855F7" strokeWidth={3} dot={false} />{/* Purple */}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            {/* Legend Logic */}
            <div className="flex gap-4 mt-2 justify-center text-xs font-bold">
                <span className="text-yellow-400">● Happy</span>
                <span className="text-blue-500">● Sad</span>
                <span className="text-red-500">● Angry</span>
                <span className="text-purple-500">● Anxious</span>
            </div>
        </div>
    );
};

export default TrendChart;
