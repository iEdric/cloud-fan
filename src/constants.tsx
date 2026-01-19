import React from 'react';

export const GEAR_SPEEDS = {
  0: 0,
  1: 1.5,
  2: 0.8,
  3: 0.4,
  4: 0.08, // Seconds per rotation (Faster!)
};

export const ADVANTAGES = [
  { icon: '🌱', title: '绿色低碳', desc: '不产生物理功耗，真正的碳中和。' },
  { icon: '🥗', title: '健康环保', desc: '拒绝感冒，远离风扇病，心理降温。' },
  { icon: '🔋', title: '极度省电', desc: '屏幕亮着就在工作，仅耗电0.0001瓦。' },
  { icon: '🌌', title: '节省空间', desc: '存在于云端，无需物理收纳空间。' },
  { icon: '📱', title: '随身携带', desc: '只要有网络的地方，就有清凉的感觉。' }
];

export const SittingFan: React.FC<{ gear: number }> = ({ gear }) => {
  const speed = GEAR_SPEEDS[gear as keyof typeof GEAR_SPEEDS];
  const rotationDuration = speed === 0 ? '0s' : `${speed}s`;
  
  return (
    <div className="relative flex flex-col items-center">
      {/* Fan Head */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl flex items-center justify-center">
        {/* Outer Grill/Cage */}
        <div className="absolute inset-2 rounded-full border border-white/10 z-20 flex items-center justify-center overflow-hidden">
          {/* Radial Lines of the Grill */}
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-full h-[1px] bg-white/10" 
              style={{ transform: `rotate(${i * 15}deg)` }}
            />
          ))}
          {/* Circular Rings of the Grill */}
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-16 rounded-full border border-white/10" />
        </div>

        {/* Rotating Blades Container */}
        <div 
          className="relative w-full h-full transition-all duration-1000"
          style={{
            animation: speed > 0 ? `spin ${rotationDuration} linear infinite` : 'none'
          }}
        >
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
          
          {/* Central Hub */}
          <div className="absolute inset-0 m-auto w-10 h-10 bg-cyan-400 rounded-full z-10 shadow-[0_0_20px_rgba(34,211,238,0.8)] border-2 border-white/20"></div>
          
          {/* Blades */}
          {[0, 120, 240].map((angle) => (
            <div
              key={angle}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full origin-bottom w-12 h-24 md:w-16 md:h-32 bg-gradient-to-t from-cyan-500/80 to-blue-400/40 rounded-full blur-[0.5px]"
              style={{ transform: `translateX(-50%) translateY(-100%) rotate(${angle}deg)` }}
            >
              <div className="w-full h-full bg-white/10 rounded-full border border-white/20"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Neck / Support */}
      <div className="w-6 h-12 md:h-16 bg-gradient-to-b from-white/20 to-white/5 backdrop-blur-md border-x border-white/10 shadow-lg"></div>

      {/* Base */}
      <div className="relative w-48 h-10 md:w-64 md:h-12 bg-gradient-to-t from-white/10 to-white/20 rounded-t-[40%] border-t border-x border-white/20 shadow-2xl flex items-center justify-center overflow-hidden">
        {/* Futuristic glowing line on base */}
        <div className={`absolute bottom-0 left-0 h-1 bg-cyan-400 transition-all duration-500 shadow-[0_0_10px_#22d3ee] ${gear > 0 ? 'w-full' : 'w-0'}`}></div>
        <div className="text-[10px] text-white/30 tracking-[0.3em] font-black uppercase">Cloud Hardware</div>
      </div>
      
      {/* Decorative shadow on ground */}
      <div className="w-40 h-4 bg-black/20 blur-xl rounded-full mt-1"></div>
    </div>
  );
};