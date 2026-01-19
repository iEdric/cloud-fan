import React, { useState, useEffect, useCallback } from 'react';
import { FanGear } from './types';
import { ADVANTAGES, SittingFan } from './constants';

const STATIC_TIPS = [
  "心中有风，处处清凉。",
  "心静自然凉。",
  "意念制冷中，请配合脑补。",
  "望梅止渴，看扇止热。",
  "正在虚拟北极环境中...",
  "每一转都是精神的慰藉。",
  "拒绝空调病，从意念开始。",
  "您的心理温度已下降 0.5 度。"
];

const App: React.FC = () => {
  const [gear, setGear] = useState<FanGear>(FanGear.OFF);
  const [tip, setTip] = useState<string>(STATIC_TIPS[0]);

  const updateTip = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * STATIC_TIPS.length);
    setTip(STATIC_TIPS[randomIndex]);
  }, []);

  useEffect(() => {
    if (gear !== FanGear.OFF) {
      updateTip();
    }
  }, [gear, updateTip]);

  const handleGearChange = (newGear: FanGear) => {
    setGear(newGear);
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-white flex flex-col items-center justify-between p-4 md:p-8 relative">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="z-10 text-center space-y-2 mt-4 md:mt-8">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
          CLOUD SIT-FAN
        </h1>
        <p className="text-slate-400 font-medium tracking-widest uppercase text-xs md:text-sm">
          Desk Edition • Avant-Garde Virtual Cooling
        </p>
      </header>

      {/* Main Fan Area */}
      <main className="relative z-10 flex flex-col items-center justify-center flex-grow w-full max-w-4xl py-8">
        {/* The Sitting Fan Unit */}
        <div className="relative">
          <SittingFan gear={gear} />
        </div>

        {/* Psychological Status */}
        <div className="mt-8 h-16 text-center max-w-sm px-4">
          <p className="text-lg md:text-xl font-light italic text-cyan-200 transition-opacity duration-500">
            "{tip}"
          </p>
          {gear !== FanGear.OFF && (
            <div className="flex items-center justify-center space-x-2 mt-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">System Active</span>
            </div>
          )}
        </div>

        {/* Controls Container */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 p-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            {[FanGear.OFF, FanGear.LOW, FanGear.MEDIUM, FanGear.HIGH, FanGear.MAX].map((g) => (
              <button
                key={g}
                onClick={() => handleGearChange(g)}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-xl font-bold text-sm md:text-base transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  gear === g 
                  ? 'bg-cyan-500 text-slate-900 shadow-[0_0_20px_rgba(6,182,212,0.5)]' 
                  : 'bg-white/10 hover:bg-white/20 text-slate-300'
                }`}
              >
                {g === 0 ? 'OFF' : `L${g}`}
              </button>
            ))}
          </div>
          <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">Touch sensitive gear selector</div>
        </div>
      </main>

      {/* Manifesto & Advantages */}
      <section className="z-10 w-full max-w-5xl grid grid-cols-2 md:grid-cols-5 gap-3 mt-4 mb-4">
        {ADVANTAGES.map((adv, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors group">
            <div className="text-xl mb-1 group-hover:scale-110 transition-transform inline-block">{adv.icon}</div>
            <h3 className="font-bold text-cyan-400 text-[11px] uppercase tracking-wider">{adv.title}</h3>
            <p className="text-[10px] text-slate-500 mt-1 leading-tight">{adv.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer Note */}
      <footer className="z-10 text-center pb-2 opacity-60">
        <p className="text-slate-600 text-[9px] tracking-widest uppercase">
          Zero friction • Zero maintenance • Zero breeze • 100% Aesthetics
        </p>
      </footer>
    </div>
  );
};

export default App;