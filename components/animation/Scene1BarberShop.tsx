import React from 'react';
import { CharacterZekai } from './CharacterZekai';
import { CharacterBerber } from './CharacterBerber';
import { Viseme } from '../../types/animation';

interface Scene1BarberShopProps {
  currentTime: number; // 0.0 to 4.5
  isMuted?: boolean;
}

export const Scene1BarberShop: React.FC<Scene1BarberShopProps> = ({ currentTime }) => {
  // Scissor rhythm: cycle every 0.3s
  const scissorCycle = (currentTime % 0.3) / 0.3;
  const scissorAngle = Math.sin(scissorCycle * Math.PI) * 22; // 0 to 22 degrees
  const isSnippingClose = scissorCycle > 0.4 && scissorCycle < 0.6;

  // Zekai nervous shoulder shrug on every scissor snip
  const shoulderShake = isSnippingClose ? -3 : 0;
  const zekaiTilt = Math.sin(currentTime * 2) * 1.5;

  // Dialogue 1: Zekai speaking from 0.6s to 2.7s
  const isZekaiTalking = currentTime >= 0.6 && currentTime <= 2.7;
  let zekaiViseme: Viseme = 'closed';
  if (isZekaiTalking) {
    const speechCycle = Math.floor((currentTime - 0.6) * 7) % 4;
    const visemeMap: Viseme[] = ['open_a', 'open_e', 'round_o', 'small_u'];
    zekaiViseme = visemeMap[speechCycle];
  } else {
    zekaiViseme = 'nervous_wobble';
  }

  // Dialogue 2: Berber speaking from 2.8s to 4.4s
  const isBerberTalking = currentTime >= 2.8 && currentTime <= 4.4;
  let berberViseme: Viseme = 'closed';
  if (isBerberTalking) {
    const berberCycle = Math.floor((currentTime - 2.8) * 6) % 3;
    const bMap: Viseme[] = ['open_a', 'open_e', 'round_o'];
    berberViseme = bMap[berberCycle];
  }

  // Natural blinking
  const isZekaiBlink = (currentTime > 1.8 && currentTime < 2.0) || (currentTime > 3.6 && currentTime < 3.8);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#F5EBE1] to-[#EAD9C8] flex flex-col items-center justify-end select-none">
      {/* Background Barber Shop Wall */}
      <div className="absolute inset-0 z-0">
        {/* Vintage warm wall color with vertical pinstripes */}
        <div
          className="w-full h-full opacity-15"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #854D0E 0px, #854D0E 2px, transparent 2px, transparent 36px)',
          }}
        />

        {/* Vintage Barber Shop Certificate / Frame on wall */}
        <div className="absolute top-10 left-6 w-16 h-20 bg-amber-50 border-2 border-stone-800 rounded-sm shadow-sm rotate-[-3deg] p-1.5 flex flex-col justify-between">
          <div className="w-full h-1 bg-amber-700/40" />
          <div className="text-[7px] font-black text-amber-950 uppercase tracking-tighter text-center">USTALIK BELGESİ</div>
          <div className="w-6 h-6 rounded-full border border-amber-800 mx-auto flex items-center justify-center text-[7px] text-amber-800 font-bold">1984</div>
        </div>

        {/* Traditional Turkish Barber Mirror Frame */}
        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[88%] h-[68%] border-[6px] border-[#78350F] rounded-t-3xl bg-gradient-to-b from-sky-100/90 to-sky-50/70 shadow-lg overflow-hidden">
          {/* Mirror light reflection diagonal sheen */}
          <div className="absolute -top-12 -left-20 w-44 h-96 bg-white/35 rotate-45 pointer-events-none" />

          {/* Mirror reflection of the salon interior / lamps */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-6 opacity-30">
            <div className="w-8 h-8 rounded-full border border-stone-700 bg-amber-100" />
            <div className="w-8 h-8 rounded-full border border-stone-700 bg-amber-100" />
          </div>
        </div>

        {/* Barber Shelf under mirror */}
        <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-[94%] h-10 bg-[#92400E] border-2 border-stone-900 rounded-md shadow-md z-10 flex items-center justify-between px-4">
          {/* Kolonya Bottle (Classic Turkish Pereja/Paşabahçe Lemon Cologne) */}
          <div className="relative flex flex-col items-center">
            <div className="w-2.5 h-3 bg-amber-400 border border-stone-800 rounded-t-sm" />
            <div className="w-5 h-8 bg-emerald-400/80 border-2 border-stone-900 rounded-sm flex items-center justify-center">
              <span className="text-[7px] font-bold text-stone-900 leading-none">80°</span>
            </div>
          </div>

          {/* Barbicide Sanitizing Jar with Combs */}
          <div className="relative flex flex-col items-center">
            <div className="w-4 h-2 bg-stone-300 border border-stone-800 rounded-t-md" />
            <div className="w-7 h-10 bg-cyan-500/80 border-2 border-stone-900 rounded-b-md flex items-center justify-center relative overflow-hidden">
              <div className="absolute w-1 h-8 bg-red-500 rotate-12 -top-1" />
              <div className="absolute w-1 h-8 bg-amber-400 -rotate-12 -top-1" />
            </div>
          </div>

          {/* Arko Shaving Cream Tin */}
          <div className="w-7 h-5 bg-red-600 border-2 border-stone-900 rounded-sm flex items-center justify-center">
            <span className="text-[6px] font-black text-white tracking-tighter">ARKO</span>
          </div>

          {/* Water Spray Bottle */}
          <div className="relative flex flex-col items-center">
            <div className="w-4 h-3 bg-stone-800 rounded-t-sm" />
            <div className="w-6 h-9 bg-blue-600/90 border-2 border-stone-900 rounded-sm" />
          </div>
        </div>

        {/* Vintage Checkerboard Barbershop Floor */}
        <div
          className="absolute bottom-0 w-full h-[22%] bg-stone-300 border-t-2 border-stone-900"
          style={{
            backgroundImage:
              'linear-gradient(45deg, #1C1917 25%, transparent 25%), linear-gradient(-45deg, #1C1917 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1C1917 75%), linear-gradient(-45deg, transparent 75%, #1C1917 75%)',
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 0 12px, 12px -12px, -12px 0px',
            opacity: 0.18,
          }}
        />
      </div>

      {/* Main Barber Chair Backrest (Black leather tufting) */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-56 bg-stone-900 border-4 border-stone-950 rounded-t-3xl shadow-2xl z-0">
        <div className="w-full h-full flex flex-col justify-around py-4 px-3 opacity-30">
          <div className="w-full h-1 bg-stone-600 rounded" />
          <div className="w-full h-1 bg-stone-600 rounded" />
          <div className="w-full h-1 bg-stone-600 rounded" />
        </div>
      </div>

      {/* CHARACTERS LAYER */}
      <div className="relative w-full h-[78%] z-20 flex items-end justify-center pointer-events-none">
        {/* Berber in background (higher Z / standing behind chair) */}
        <div className="absolute bottom-24 translate-x-14 z-10">
          <CharacterBerber
            pose="cutting"
            isTalking={isBerberTalking}
            viseme={berberViseme}
            scissorAngle={scissorAngle}
            scale={0.92}
          />
        </div>

        {/* Floating hair snip particle effects */}
        {currentTime < 4.0 && (
          <div className="absolute bottom-52 translate-x-10 z-25 pointer-events-none">
            <span
              className="inline-block w-1.5 h-3 bg-stone-900 rounded-full animate-bounce opacity-70"
              style={{ animationDuration: '0.4s' }}
            />
          </div>
        )}

        {/* Zekai in front (sitting in barber chair) */}
        <div className="absolute bottom-0 z-20">
          <CharacterZekai
            emotion="worried"
            viseme={zekaiViseme}
            hairState="full"
            isBlinking={isZekaiBlink}
            pupilScale={0.88}
            eyebrowsOffset={-4}
            sweatDrop={currentTime > 1.2}
            shoulderShake={shoulderShake}
            headTilt={zekaiTilt}
            capeVisible={true}
            scale={1.22}
          />
        </div>
      </div>

      {/* Dynamic Scissor Snip Onomatopoeia comic burst */}
      {isSnippingClose && (
        <div className="absolute top-[38%] right-10 z-30 font-black italic text-stone-900 text-xs bg-amber-300 border-2 border-stone-900 px-2 py-0.5 rounded rotate-12 shadow animate-ping">
          ŞIKIR!
        </div>
      )}
    </div>
  );
};
