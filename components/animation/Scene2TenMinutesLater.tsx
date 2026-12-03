import React from 'react';
import { CharacterZekai } from './CharacterZekai';
import { CharacterBerber } from './CharacterBerber';
import { Viseme } from '../../types/animation';

interface Scene2TenMinutesLaterProps {
  currentTime: number; // 4.5 to 9.0
}

export const Scene2TenMinutesLater: React.FC<Scene2TenMinutesLaterProps> = ({ currentTime }) => {
  // 4.5s to 5.4s: Blackout Screen with "10 DAKİKA SONRA..."
  const isBlackout = currentTime >= 4.5 && currentTime < 5.4;

  // After 5.4s: Shock reveal!
  const revealTime = Math.max(0, currentTime - 5.4);

  // Pupil shrinks dramatically from 1.0 down to 0.28 over 0.6 seconds!
  const pupilScale = Math.max(0.28, 1.0 - revealTime * 1.5);

  // Eyebrows shoot up
  const eyebrowsOffset = Math.min(14, revealTime * 25) * -1; // -14px raised

  // Neck duster brush rhythmic dusting motion
  const brushCycle = (currentTime * 4.5) % Math.PI * 2;
  const brushOffsetX = Math.sin(brushCycle) * 14;
  const brushOffsetY = Math.cos(brushCycle) * 8;

  // Berber talking from 6.2s to 8.8s: "Nasıl oldu aslanım? Gençleştin valla!"
  const isBerberTalking = currentTime >= 6.2 && currentTime <= 8.8;
  let berberViseme: Viseme = 'closed';
  if (isBerberTalking) {
    const bCycle = Math.floor((currentTime - 6.2) * 6.5) % 4;
    const map: Viseme[] = ['open_a', 'open_e', 'round_o', 'open_a'];
    berberViseme = map[bCycle];
  }

  // Zekai's jaw drops slightly in absolute disbelief
  const zekaiViseme: Viseme = revealTime > 0.3 ? 'shock_open' : 'closed';

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#F5EBE1] to-[#EAD9C8] flex flex-col items-center justify-end select-none">
      {/* Blackout transition card: "10 DAKİKA SONRA..." */}
      {isBlackout && (
        <div className="absolute inset-0 z-50 bg-stone-950 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
          {/* Subtle spinning analog clock graphic */}
          <div className="w-16 h-16 rounded-full border-4 border-stone-700 flex items-center justify-center mb-6 relative">
            <div className="w-1 h-5 bg-amber-400 absolute top-3 origin-bottom rotate-45 animate-spin" style={{ animationDuration: '1.2s' }} />
            <div className="w-1.5 h-3 bg-stone-300 absolute top-5 origin-bottom rotate-180" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 z-10" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-widest leading-relaxed drop-shadow-md">
            10 DAKİKA<br />
            <span className="text-amber-400">SONRA...</span>
          </h2>
          <div className="w-12 h-1 bg-amber-500 rounded-full mt-4" />
        </div>
      )}

      {/* REVEALED BARBERSHOP INTERIOR */}
      <div className="absolute inset-0 z-0">
        {/* Salon Wall Pattern */}
        <div
          className="w-full h-full opacity-15"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #854D0E 0px, #854D0E 2px, transparent 2px, transparent 36px)',
          }}
        />

        {/* Traditional Turkish Barber Mirror Frame */}
        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[88%] h-[68%] border-[6px] border-[#78350F] rounded-t-3xl bg-gradient-to-b from-sky-100/90 to-sky-50/70 shadow-lg overflow-hidden">
          <div className="absolute -top-12 -left-20 w-44 h-96 bg-white/35 rotate-45 pointer-events-none" />
        </div>

        {/* Shelf */}
        <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-[94%] h-10 bg-[#92400E] border-2 border-stone-900 rounded-md shadow-md z-10 flex items-center justify-between px-4">
          <div className="w-5 h-8 bg-emerald-400/80 border-2 border-stone-900 rounded-sm flex items-center justify-center">
            <span className="text-[7px] font-bold text-stone-900">80°</span>
          </div>
          <div className="w-7 h-5 bg-red-600 border-2 border-stone-900 rounded-sm flex items-center justify-center">
            <span className="text-[6px] font-black text-white">ARKO</span>
          </div>
        </div>

        {/* Floor */}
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

      {/* Main Barber Chair Backrest */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-56 bg-stone-900 border-4 border-stone-950 rounded-t-3xl shadow-2xl z-0" />

      {/* CHARACTERS LAYER */}
      <div className="relative w-full h-[78%] z-20 flex items-end justify-center pointer-events-none">
        {/* Berber in background: Smiling proudly and brushing Zekai's neck */}
        <div className="absolute bottom-24 translate-x-14 z-10">
          <CharacterBerber
            pose="dusting_proud"
            isTalking={isBerberTalking}
            viseme={berberViseme}
            brushOffset={{ x: brushOffsetX, y: brushOffsetY }}
            scale={0.92}
          />
        </div>

        {/* Powder dust particles in air from brush */}
        <div className="absolute bottom-48 translate-x-6 z-25 pointer-events-none">
          <span className="inline-block w-2 h-2 bg-yellow-100 rounded-full animate-ping opacity-60" />
        </div>

        {/* Zekai in front: FROZEN IN SHOCK, SHAVED SIDES, 3 HAIRS ON TOP */}
        <div className="absolute bottom-0 z-20">
          <CharacterZekai
            emotion="shocked"
            viseme={zekaiViseme}
            hairState="shaved" // Shaved sides + 3 funny hairs
            isBlinking={false} // Eyes wide open frozen in shock!
            pupilScale={pupilScale} // Shrunken pupils!
            eyebrowsOffset={eyebrowsOffset} // Eyebrows shot up!
            sweatDrop={true}
            shoulderShake={0}
            headTilt={0}
            capeVisible={true}
            scale={1.22}
          />
        </div>
      </div>

      {/* Comedic Shock Speed Lines on the sides */}
      {revealTime > 0.2 && revealTime < 2.0 && (
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          <div className="absolute top-24 left-4 w-12 h-0.5 bg-red-500/60 rotate-12" />
          <div className="absolute top-36 left-6 w-16 h-0.5 bg-red-500/60 rotate-6" />
          <div className="absolute top-24 right-4 w-12 h-0.5 bg-red-500/60 -rotate-12" />
          <div className="absolute top-36 right-6 w-16 h-0.5 bg-red-500/60 -rotate-6" />
        </div>
      )}

      {/* Comic Powder Dust sound text */}
      <div className="absolute top-[44%] right-12 z-30 font-black italic text-stone-700 text-xs bg-white/90 border border-stone-800 px-2 py-0.5 rounded shadow">
        ŞIRK! ŞIRK!
      </div>
    </div>
  );
};
