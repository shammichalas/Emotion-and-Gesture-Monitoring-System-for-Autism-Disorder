import React, { useEffect, useState } from 'react';
import ModernHeader from './components/ModernHeader';
import StatusCards from './components/StatusCards';
import TrendChart from './components/TrendChart';
import GesturePanel from './components/GesturePanel';
import { Camera } from 'lucide-react';

function App() {
  const [data, setData] = useState({
    emotion: 'Neutral',
    gesture: 'None',
    behavior: 'Normal',
    probs: { Happy: 0, Sad: 0, Angry: 0, Fear: 0, Surprise: 0, Neutral: 0 }
  });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:5000/api/status')
        .then(res => res.json())
        .then(newData => {
          setData(newData);
          setHistory(prev => {
            // Add timestamp and all probabilities to history
            const item = {
              name: new Date().toLocaleTimeString(),
              ...newData.probs
            };
            return [...prev, item].slice(-30); // Keep last 30 points
          });
        })
        .catch(err => console.error("Error fetching data:", err));
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-gray-100 flex flex-col overflow-hidden">
      <ModernHeader />

      <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1600px] mx-auto w-full">

        {/* LEFT COLUMN: Video & Chart (40-50% width in visual, let's go col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">

          {/* Live Camera Feed Card */}
          <div className="bg-[#1E293B] p-2 rounded-xl shadow-2xl border border-[#334155]">
            <div className="bg-black rounded-lg overflow-hidden relative aspect-[4/3] border border-gray-800">
              <div className="absolute top-2 left-2 z-10 bg-black/60 px-2 py-1 rounded text-xs font-mono text-white flex items-center gap-2">
                <Camera size={14} className="text-red-500 animate-pulse" /> REC
              </div>
              <img
                src="http://localhost:5000/video_feed"
                alt="System Video Stream"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 px-2 flex justify-between items-center">
              <div>
                <span className="text-gray-400 text-sm font-bold uppercase mr-2">Emotion:</span>
                <span className="text-yellow-400 text-xl font-extrabold">{data.emotion}</span>
              </div>
              <div>
                <span className="text-gray-400 text-sm font-bold uppercase mr-2">Gesture:</span>
                <span className="text-blue-400 text-xl font-extrabold">{data.gesture}</span>
              </div>
            </div>
          </div>

          {/* Chart Area (Below Video) */}
          <div className="flex-1 min-h-[250px]">
            <TrendChart history={history} />
          </div>
        </div>

        {/* RIGHT COLUMN: Stats & Gestures (col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <StatusCards data={data} />

          <div className="flex-1">
            <GesturePanel currentGesture={data.gesture} />
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
