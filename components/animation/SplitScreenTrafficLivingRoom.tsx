import React from 'react';
import { CharacterKiz } from './CharacterKiz';
import { CharacterZekai } from './CharacterZekai';
import { Viseme } from '../../types/animation';

interface SplitScreenTrafficLivingRoomProps {
  currentTime: number;
  zekaiViseme?: Viseme;
  kizViseme?: Viseme;
}

export const SplitScreenTrafficLivingRoom: React.FC<SplitScreenTrafficLivingRoomProps> = ({
  currentTime,
  zekaiViseme = 'open_a',
  kizViseme = 'closed',
}) => {
  // Motorcycle engine vibration shake
  const motoShake = Math.sin(currentTime * 35) * 2;
  // Horn pulsing animation
  const hornPulse = Math.sin(currentTime * 8) > 0.2;

  return (
    <div className="relative w-full h-full overflow-hidden flex select-none bg-stone-950">
      {/* LEFT HALF: Cozy Living Room with Girl Drinking Coffee */}
      <div className="w-1/2 h-full relative overflow-hidden bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A] border-r-2 border-stone-900 flex flex-col justify-end">
        {/* Living Room Background Wall */}
        <div className="absolute inset-0">
          {/* Wall Lamp / Window glow */}
          <div className="absolute top-8 left-6 w-20 h-28 bg-amber-100/60 rounded-t-full border border-amber-300/40" />
          {/* Potted Plant leaf */}
          <div className="absolute bottom-28 left-2 w-10 h-16 bg-emerald-600 rounded-t-full rotate-12 opacity-80" />
          {/* Cozy Sofa Back */}
          <div className="absolute bottom-16 left-0 right-0 h-44 bg-[#D97706]/20 rounded-t-2xl border-t border-amber-600/30" />
        </div>

        {/* Girl Character: Calm, Bun hair, holding phone to ear */}
        <div className="relative z-10 flex justify-center pb-8">
          <CharacterKiz
            emotion="drinking_coffee"
            viseme={kizViseme}
            hairStyle="bun"
            isDrinking={currentTime < 1.8}
            isHoldingPhone={true}
            scale={1.05}
          />
        </div>

        {/* Left Side Label */}
        <div className="absolute top-4 left-3 z-20 bg-stone-950/80 backdrop-blur-sm border border-stone-800 px-2 py-0.5 rounded text-[9px] font-black text-amber-300">
          EV (HUZUR)
        </div>
      </div>

      {/* RIGHT HALF: Chaotic Istanbul Traffic with Zekai on Motorcycle */}
      <div className="w-1/2 h-full relative overflow-hidden bg-gradient-to-b from-sky-200 via-stone-300 to-stone-400 flex flex-col justify-end">
        {/* City Street Background */}
        <div className="absolute inset-0">
          {/* City skyline silhouettes */}
          <div className="absolute top-10 left-0 right-0 h-24 bg-stone-400/50" />
          {/* Street surface */}
          <div className="absolute bottom-0 w-full h-40 bg-stone-700" />
        </div>

        {/* White City Bus on the Left of Zekai */}
        <div className="absolute top-20 -left-6 w-32 h-44 bg-white border-2 border-stone-900 rounded-lg shadow-lg z-0">
          <div className="w-full h-8 bg-emerald-600 mt-2 border-y border-stone-900 flex items-center px-2">
            <span className="text-[7px] font-black text-white">İETT · 500T</span>
          </div>
          {/* Bus Windows with passengers */}
          <div className="flex gap-1 p-1 mt-1">
            <div className="w-6 h-7 bg-sky-200 border border-stone-800 rounded-sm" />
            <div className="w-6 h-7 bg-sky-200 border border-stone-800 rounded-sm" />
            <div className="w-6 h-7 bg-sky-200 border border-stone-800 rounded-sm" />
          </div>
          {/* Exhaust smoke cloud */}
          <div className="absolute -bottom-4 right-2 w-10 h-10 bg-stone-300/80 rounded-full blur-[1px] animate-ping" style={{ animationDuration: '0.9s' }} />
        </div>

        {/* Red Car on the Right of Zekai with Angry Driver Shouting */}
        <div className="absolute top-28 -right-8 w-32 h-36 bg-red-600 border-2 border-stone-900 rounded-lg shadow-lg z-0">
          <div className="w-14 h-12 bg-sky-200 border border-stone-900 rounded-t m-2 relative">
            {/* Angry driver yelling */}
            <div className="absolute bottom-0 left-1 w-6 h-8 bg-amber-200 border border-stone-900 rounded-full" />
            <div className="absolute -top-3 -left-3 text-xs">😡</div>
          </div>
        </div>

        {/* Blaring Horn Graphic Waves */}
        {hornPulse && (
          <div className="absolute top-16 right-4 z-20 flex flex-col items-center animate-bounce">
            <div className="bg-amber-400 text-stone-950 font-black text-[9px] px-1.5 py-0.5 rounded border border-stone-900 shadow">
              DÜÜÜT!
            </div>
            <div className="text-amber-500 text-sm">📯</div>
          </div>
        )}

        {/* Zekai on Motorcycle in center */}
        <div
          className="relative z-10 flex flex-col items-center pb-4 transition-transform"
          style={{ transform: `translateY(${motoShake}px)` }}
        >
          {/* Motorcycle Handlebars & Mirror */}
          <div className="w-28 h-4 bg-stone-900 rounded-full border border-stone-950 z-20 flex justify-between px-1">
            <div className="w-3 h-3 rounded-full bg-red-600 -mt-1" />
            <div className="w-3 h-3 rounded-full bg-red-600 -mt-1" />
          </div>

          {/* Motorcycle Headlight */}
          <div className="w-10 h-10 rounded-full bg-amber-300 border-2 border-stone-900 shadow-[0_0_15px_rgba(252,211,77,0.8)] z-10 -mt-2" />

          {/* Zekai Character: Screaming into phone in traffic */}
          <div className="-mt-16">
            <CharacterZekai
              emotion="shocked"
              viseme={zekaiViseme}
              hairState="full"
              pupilScale={0.8}
              eyebrowsOffset={-6}
              sweatDrop={true}
              capeVisible={false} // Street clothes / leather jacket
              scale={1.1}
            />
          </div>
        </div>

        {/* Right Side Label */}
        <div className="absolute top-4 right-3 z-20 bg-red-600 text-white border border-red-500 px-2 py-0.5 rounded text-[9px] font-black animate-pulse">
          TRAFİK (KAOS)
        </div>
      </div>

      {/* Center Dividing Line with Connecting Phone Beam */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-stone-900 z-30 flex items-center justify-center">
        <div className="w-7 h-7 rounded-full bg-amber-400 border-2 border-stone-900 text-stone-950 flex items-center justify-center text-xs shadow-lg animate-pulse">
          📞
        </div>
      </div>
    </div>
  );
};
