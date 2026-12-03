import React from 'react';
import { CharacterKiz } from './CharacterKiz';
import { CharacterZekai } from './CharacterZekai';
import { Viseme } from '../../types/animation';

interface KlimaBattleSceneProps {
  currentTime: number;
  isSplit?: boolean;
  kizViseme?: Viseme;
  zekaiViseme?: Viseme;
}

export const KlimaBattleScene: React.FC<KlimaBattleSceneProps> = ({
  currentTime,
  isSplit = false,
  kizViseme = 'closed',
  zekaiViseme = 'open_a',
}) => {
  // Shiver micro-tremor for freezing character
  const shiverX = Math.sin(currentTime * 45) * 1.5;
  // Fan rotation angle for sweating character
  const fanRotation = (currentTime * 720) % 360;
  // Frost air wave cycle
  const frostWave = Math.sin(currentTime * 6);

  // If SINGLE SCENE (Scene 1: 18°C Buz Devri / Living Room under freezing AC)
  if (!isSplit) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#E0F2FE] via-[#BAE6FD] to-[#38BDF8]/40 flex flex-col justify-end select-none">
        {/* Freezing AC Unit on Wall */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-white border-2 border-stone-800 rounded-xl shadow-2xl p-2.5 z-20">
          <div className="flex items-center justify-between border-b border-stone-200 pb-1 mb-1">
            <span className="text-[9px] font-black text-stone-500 uppercase tracking-wider">
              INVERTER · TURBO COOL
            </span>
            <div className="flex items-center gap-1 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-xs font-mono font-black text-cyan-300">18°C</span>
            </div>
          </div>

          {/* AC Louver Grill */}
          <div className="w-full h-3 bg-stone-100 rounded-md border border-stone-300 relative overflow-hidden flex items-center justify-center">
            <div className="w-full h-0.5 bg-stone-400" />
          </div>

          {/* Icicles hanging from AC */}
          <div className="absolute -bottom-3 left-6 flex gap-2 text-cyan-500 text-xs">
            <span>🧊</span>
            <span>❄️</span>
            <span>🧊</span>
          </div>
        </div>

        {/* Freezing Air Blast Waves */}
        <div className="absolute top-28 left-1/2 -translate-x-1/2 w-72 flex flex-col items-center gap-3 z-15 pointer-events-none opacity-85">
          <div
            className="w-56 h-12 bg-gradient-to-b from-cyan-300/40 to-transparent rounded-full blur-sm transform -rotate-2 transition-transform"
            style={{ transform: `scale(${1 + frostWave * 0.1})` }}
          />
          <div className="flex gap-6 text-cyan-600 font-black text-xs animate-bounce">
            <span>❄️ 18°C ❄️</span>
            <span>💨 BRRRRR!</span>
            <span>❄️ BUZ</span>
          </div>
        </div>

        {/* Wall Thermometer Frozen in Ice */}
        <div className="absolute top-16 left-5 z-20 bg-cyan-100/90 border-2 border-cyan-600 rounded-xl p-2 shadow-lg flex flex-col items-center">
          <span className="text-[8px] font-black text-cyan-900">ODA DERECESİ</span>
          <span className="text-base font-black text-cyan-700 font-mono">18°C ❄️</span>
          <span className="text-[7px] font-bold text-cyan-600 bg-cyan-200 px-1 rounded mt-0.5">
            SİBİRYA MODU
          </span>
        </div>

        {/* Frost Crystals on Screen Border */}
        <div className="absolute inset-0 border-8 border-cyan-300/30 pointer-events-none z-30" />

        {/* Shivering Girl under Polar Blanket in center */}
        <div
          className="relative z-10 flex flex-col items-center pb-16 transition-transform"
          style={{ transform: `translateX(${shiverX}px)` }}
        >
          {/* Shivering Polar Blanket wrap */}
          <div className="relative">
            <CharacterKiz
              emotion="angry_steaming"
              viseme={kizViseme}
              hairStyle="bun"
              isDrinking={false}
              isHoldingPhone={true}
              scale={1.3}
            />

            {/* Cold breath puff */}
            <div className="absolute top-8 right-6 text-sm opacity-80 animate-ping">
              💨
            </div>
          </div>
        </div>

        {/* Dialog bubble */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 bg-white border-2 border-stone-900 rounded-2xl px-3.5 py-1.5 shadow-2xl animate-bounce">
          <p className="text-xs font-black text-stone-900">
            🥶 “Aşkım dondum burası niye Sibirya gibi?!”
          </p>
        </div>
      </div>
    );
  }

  // IF SPLIT SCREEN: LEFT = 18°C Freezing Girl vs RIGHT = 42°C Melting Zekai
  return (
    <div className="relative w-full h-full overflow-hidden flex select-none bg-stone-950">
      {/* LEFT HALF: Freezing 18°C Room with Shivering Girl */}
      <div className="w-1/2 h-full relative overflow-hidden bg-gradient-to-b from-[#E0F2FE] via-[#BAE6FD] to-[#0284C7]/40 border-r-2 border-stone-900 flex flex-col justify-end">
        {/* AC on Top Left */}
        <div className="absolute top-6 left-2 right-2 bg-white border border-stone-800 rounded-lg p-1.5 shadow-md z-20">
          <div className="flex items-center justify-between">
            <span className="text-[7px] font-black text-stone-500">KLİMA</span>
            <span className="text-[9px] font-mono font-black text-cyan-600 bg-cyan-100 px-1 rounded">
              18°C ❄️
            </span>
          </div>
          <div className="flex justify-around text-[10px] text-cyan-400 mt-1">
            <span>❄️</span>
            <span>💨</span>
            <span>❄️</span>
          </div>
        </div>

        {/* Frost waves */}
        <div className="absolute top-20 left-2 right-2 flex flex-col items-center opacity-70">
          <span className="text-[9px] font-black text-cyan-800 animate-pulse">BRRR! DONDUM 🥶</span>
        </div>

        {/* Shivering Girl */}
        <div
          className="relative z-10 flex justify-center pb-8 transition-transform"
          style={{ transform: `translateX(${shiverX}px)` }}
        >
          <CharacterKiz
            emotion="angry_steaming"
            viseme={kizViseme}
            hairStyle="bun"
            isDrinking={false}
            isHoldingPhone={false}
            scale={1.1}
          />
        </div>

        {/* Left Side Label */}
        <div className="absolute bottom-4 left-3 z-20 bg-cyan-600 text-white border border-cyan-400 px-2 py-0.5 rounded text-[9px] font-black">
          18°C SİBİRYA ❄️
        </div>
      </div>

      {/* RIGHT HALF: Sizzling 42°C Room with Melting Zekai */}
      <div className="w-1/2 h-full relative overflow-hidden bg-gradient-to-b from-[#FEF08A] via-[#F97316]/50 to-[#EF4444]/60 flex flex-col justify-end">
        {/* Blazing Sun & Heat Radiations */}
        <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 rounded-full border-2 border-amber-600 shadow-[0_0_25px_rgba(250,204,21,0.8)] z-0 flex items-center justify-center animate-spin" style={{ animationDuration: '20s' }}>
          <span className="text-xl">☀️</span>
        </div>

        {/* High Temp Thermometer */}
        <div className="absolute top-6 left-3 z-20 bg-red-600 text-white border border-red-400 px-2 py-0.5 rounded text-[9px] font-black animate-pulse">
          42°C YANIYORUZ! 🔥
        </div>

        {/* Whirring Desk Fan next to Zekai */}
        <div className="absolute bottom-28 left-2 w-14 h-20 z-20 flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-full border-2 border-stone-800 bg-stone-300 flex items-center justify-center shadow-lg"
            style={{ transform: `rotate(${fanRotation}deg)` }}
          >
            <div className="w-10 h-2 bg-stone-700 rounded-full absolute" />
            <div className="w-2 h-10 bg-stone-700 rounded-full absolute" />
          </div>
          <div className="w-2 h-8 bg-stone-800 -mt-1" />
          <div className="w-8 h-2 bg-stone-900 rounded-full" />
        </div>

        {/* Sweating Zekai Pulling Collar */}
        <div className="relative z-10 flex justify-center pb-8">
          <CharacterZekai
            emotion="shocked"
            viseme={zekaiViseme}
            hairState="full"
            pupilScale={0.9}
            eyebrowsOffset={-4}
            sweatDrop={true}
            capeVisible={false}
            scale={1.15}
          />
        </div>

        {/* Right Side Label */}
        <div className="absolute bottom-4 right-3 z-20 bg-red-600 text-white border border-red-500 px-2 py-0.5 rounded text-[9px] font-black">
          42°C CEHENNEM 🔥
        </div>
      </div>

      {/* Center Dividing Line with Temperature Contrast Gauge */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5 bg-stone-900 z-30 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-stone-950 border-2 border-stone-800 text-white flex items-center justify-center text-xs shadow-2xl animate-pulse">
          ⚡
        </div>
      </div>
    </div>
  );
};
