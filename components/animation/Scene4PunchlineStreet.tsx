import React from 'react';
import { CharacterZekai } from './CharacterZekai';
import { Viseme } from '../../types/animation';

interface Scene4PunchlineStreetProps {
  currentTime: number; // 13.0 to 18.0
}

export const Scene4PunchlineStreet: React.FC<Scene4PunchlineStreetProps> = ({ currentTime }) => {
  // Phase 1: 13.0s - 14.5s: Walking out with shaved head looking around
  // Phase 2: 14.5s - 15.4s: Pulling winter beanie on!
  // Phase 3: 15.4s - 18.0s: Fast walking away with beanie pulled down to eyebrows, muttering
  const isBeanieOn = currentTime >= 14.8;
  const isPuttingBeanie = currentTime >= 14.2 && currentTime < 14.8;

  // Punchline Zoom-Out effect: from 1.15 down to 0.85
  const zoomProgress = Math.min(1.0, Math.max(0, (currentTime - 14.0) / 3.5));
  const cameraScale = 1.15 - zoomProgress * 0.3; // 1.15 -> 0.85

  // Speed-walk bounce & stride
  const walkCycle = (currentTime * 7) % (Math.PI * 2);
  const zekaiWalkBounce = Math.abs(Math.sin(walkCycle)) * 6;
  const zekaiWalkTilt = Math.sin(walkCycle) * 3;
  // Position moves slightly across screen
  const zekaiPosX = Math.min(30, (currentTime - 13.0) * 12);

  // Self-muttering dialogue: "Üç aya uzar... Üç aya uzar... Sıkıntı yok." (14.8s - 17.8s)
  const isMuttering = currentTime >= 14.8 && currentTime <= 17.8;
  let zekaiViseme: Viseme = 'closed';
  if (isMuttering) {
    const cycle = Math.floor((currentTime - 14.8) * 7.5) % 4;
    const map: Viseme[] = ['small_u', 'open_a', 'round_o', 'small_u'];
    zekaiViseme = map[cycle];
  }

  // Passerby walking in opposite direction in shorts / tank top
  const passerbyX = 220 - ((currentTime - 13.0) * 45);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#FDE047] via-[#FED7AA] to-[#FDBA74] flex flex-col items-center justify-end select-none"
      style={{
        transform: `scale(${cameraScale})`,
        transformOrigin: '50% 65%',
        transition: 'transform 0.1s ease-out',
      }}
    >
      {/* Blinding Radiant Summer Sun with shimmering rings */}
      <div className="absolute top-4 right-4 z-0 pointer-events-none">
        {/* Sun disk */}
        <div className="w-24 h-24 rounded-full bg-amber-400 border-4 border-yellow-200 shadow-[0_0_60px_rgba(251,191,36,0.9)] animate-pulse" />
        {/* Radiating heat flare rays */}
        <div className="absolute inset-0 -m-6 border-2 border-dashed border-amber-300/40 rounded-full animate-spin" style={{ animationDuration: '24s' }} />
        <div className="absolute inset-0 -m-12 border border-dashed border-amber-300/25 rounded-full animate-spin" style={{ animationDuration: '36s', animationDirection: 'reverse' }} />
      </div>

      {/* Heat wave shimmer lines */}
      <div className="absolute inset-0 z-5 pointer-events-none opacity-40">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <path
            d={`M 0 ${120 + Math.sin(currentTime * 8) * 4} Q 90 ${112 + Math.cos(currentTime * 8) * 4} 180 ${120} T 360 ${120}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d={`M 0 ${200 + Math.cos(currentTime * 7) * 5} Q 90 ${192 + Math.sin(currentTime * 7) * 5} 180 ${200} T 360 ${200}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* Street & Buildings Background */}
      <div className="absolute inset-0 z-0">
        {/* Barber Shop Exterior Façade */}
        <div className="absolute top-16 left-0 w-44 h-80 bg-stone-100 border-r-4 border-stone-800 shadow-md">
          {/* Barber Shop Sign */}
          <div className="absolute top-2 left-2 right-2 bg-red-600 border-2 border-stone-900 rounded p-1.5 shadow flex flex-col items-center">
            <span className="text-[10px] font-black text-white tracking-widest leading-none">BERBER SELİM</span>
            <span className="text-[6px] font-bold text-amber-200 tracking-tighter">ERKEK KUAFÖRÜ</span>
          </div>

          {/* Barber Pole Striped Cylinder */}
          <div className="absolute top-18 -right-3.5 w-6 h-22 bg-white border-2 border-stone-900 rounded-full overflow-hidden shadow">
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #EF4444 0px, #EF4444 6px, #FFFFFF 6px, #FFFFFF 12px, #3B82F6 12px, #3B82F6 18px, #FFFFFF 18px, #FFFFFF 24px)',
              }}
            />
          </div>

          {/* Barber Shop Glass Door */}
          <div className="absolute bottom-0 left-4 w-28 h-52 bg-sky-200/60 border-2 border-stone-800 rounded-t">
            <div className="w-1.5 h-6 bg-stone-800 rounded absolute right-2 top-24" />
          </div>
        </div>

        {/* Digital Pharmacy/City Thermometer on street corner */}
        <div className="absolute top-14 right-20 bg-stone-950 border-2 border-stone-800 rounded px-2.5 py-1.5 shadow-lg flex flex-col items-center">
          <span className="text-[8px] font-bold text-stone-400">SICAKLIK</span>
          <span className="text-sm font-black text-emerald-400 tracking-tight font-mono animate-pulse">38°C</span>
          <span className="text-[7px] font-black text-amber-400">GÜNEŞLİ ☀️</span>
        </div>

        {/* Summer Passerby in Tank Top & Shorts (Walking opposite direction) */}
        {passerbyX > -60 && passerbyX < 260 && (
          <div
            className="absolute bottom-28 z-10 pointer-events-none transition-transform"
            style={{ transform: `translateX(${passerbyX}px)` }}
          >
            <svg viewBox="0 0 100 160" className="w-16 h-28 overflow-visible">
              {/* Head with sunglasses */}
              <circle cx="50" cy="30" r="14" fill="#FDBA74" stroke="#18181B" strokeWidth="2" />
              {/* Cool Sunglasses */}
              <rect x="42" y="26" width="18" height="6" rx="2" fill="#18181B" />
              {/* Sleeveless Tank Top */}
              <path d="M 38 44 L 62 44 L 66 85 L 34 85 Z" fill="#F43F5E" stroke="#18181B" strokeWidth="2" />
              {/* Summer Shorts */}
              <path d="M 34 85 L 66 85 L 64 110 L 52 110 L 50 95 L 48 110 L 36 110 Z" fill="#0284C7" stroke="#18181B" strokeWidth="2" />
              {/* Ice cream cone in hand */}
              <path d="M 70 65 L 75 75 L 65 75 Z" fill="#D97706" />
              <circle cx="70" cy="62" r="5" fill="#EC4899" />
            </svg>
          </div>
        )}

        {/* Sidewalk Cobblestone & Curb */}
        <div className="absolute bottom-0 w-full h-28 bg-[#D6D3D1] border-t-4 border-stone-900 shadow-inner">
          <div
            className="w-full h-full opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #292524 0px, #292524 2px, transparent 2px, transparent 32px)',
            }}
          />
          <div className="w-full h-3 bg-stone-500 border-b border-stone-700" />
        </div>
      </div>

      {/* ZEKAİ WALKING ON STREET (Foreground) */}
      <div
        className="relative z-20 flex flex-col items-center pointer-events-none transition-transform"
        style={{
          transform: `translate(${zekaiPosX}px, -${zekaiWalkBounce}px)`,
        }}
      >
        {/* Putting Beanie Motion Indicator */}
        {isPuttingBeanie && (
          <div className="absolute -top-10 z-30 font-black italic text-stone-900 text-[10px] bg-yellow-300 border-2 border-stone-900 px-2 py-0.5 rounded shadow animate-bounce">
            BEREYİ ÇEKER!
          </div>
        )}

        {/* Zekai Character */}
        <div style={{ transform: `rotate(${zekaiWalkTilt}deg)` }}>
          <CharacterZekai
            emotion="defeated_beanie"
            viseme={zekaiViseme}
            hairState={isBeanieOn ? 'beanie' : 'shaved'}
            isBlinking={false}
            pupilScale={0.7}
            eyebrowsOffset={isBeanieOn ? 2 : -2}
            sweatDrop={true} // Heavy sweat in 38°C with winter beanie!
            capeVisible={false} // Outside in streetwear jacket
            scale={1.25}
          />
        </div>

        {/* Self-consoling thought bubble / dialog line tag */}
        {isMuttering && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white/95 border-2 border-stone-900 rounded-xl px-3 py-1.5 shadow-xl text-center whitespace-nowrap z-40">
            <span className="text-[11px] font-black text-stone-900 italic tracking-tight">
              “Üç aya uzar... Sıkıntı yok.”
            </span>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r-2 border-b-2 border-stone-900 rotate-45" />
          </div>
        )}
      </div>

      {/* High contrast punchline footer banner */}
      <div className="absolute top-2 left-3 right-3 z-30 flex items-center justify-between pointer-events-none">
        <div className="bg-stone-950/80 backdrop-blur-sm border border-stone-800 text-stone-200 text-[10px] font-semibold px-2.5 py-1 rounded-md shadow">
          ☀️ 38°C YAZ SICAKLIĞI
        </div>
        <div className="bg-red-600/90 border border-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow animate-pulse">
          ❄️ KIŞLIK YÜN BERE
        </div>
      </div>
    </div>
  );
};
