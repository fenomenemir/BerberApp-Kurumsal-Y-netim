import React from 'react';
import { CharacterKiz } from './CharacterKiz';
import { Viseme } from '../../types/animation';

interface LivingRoomSceneProps {
  currentTime: number;
  isAngry?: boolean;
  kizViseme?: Viseme;
}

export const LivingRoomScene: React.FC<LivingRoomSceneProps> = ({
  currentTime,
  isAngry = false,
  kizViseme = 'closed',
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A] flex flex-col justify-end select-none">
      {/* Living Room Background Wall */}
      <div className="absolute inset-0">
        {/* Warm wall lamp glow */}
        <div className="absolute top-10 left-8 w-28 h-36 bg-amber-100/70 rounded-t-full border border-amber-300/40 shadow-sm" />

        {/* Wall Clock (like in Video 2) */}
        <div className="absolute top-14 right-10 w-16 h-16 rounded-full bg-white border-2 border-stone-800 shadow-md flex items-center justify-center">
          <div className="w-1 h-5 bg-stone-900 absolute top-3" />
          <div className="w-4 h-1 bg-stone-900 absolute right-4" />
          <div className="w-2 h-2 rounded-full bg-red-600" />
        </div>

        {/* Potted Houseplant */}
        <div className="absolute bottom-28 left-4 w-16 h-28 z-0">
          <div className="w-10 h-10 bg-amber-800 rounded-b-lg border border-stone-900 mx-auto" />
          <div className="w-14 h-20 bg-emerald-600 rounded-t-full -mt-16 mx-auto opacity-80" />
        </div>

        {/* Cozy Living Room Sofa / Armchair */}
        <div className="absolute bottom-16 left-6 right-6 h-64 bg-[#D97706]/20 rounded-t-3xl border-t-2 border-amber-600/30" />

        {/* Coffee Table in front with steaming mug */}
        <div className="absolute bottom-0 w-full h-24 bg-[#B45309] border-t-4 border-stone-900 shadow-2xl z-20 flex justify-center">
          <div className="w-full h-2 bg-amber-600" />
        </div>
      </div>

      {/* Girl in center */}
      <div className="relative z-10 flex flex-col items-center pb-16">
        <CharacterKiz
          emotion={isAngry ? 'angry_steaming' : 'drinking_coffee'}
          viseme={kizViseme}
          hairStyle="bun"
          isDrinking={!isAngry}
          isHoldingPhone={true}
          scale={1.35}
        />
      </div>

      {/* Trip Dialogue Balloon if Angry */}
      {isAngry && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 bg-red-600 text-white font-black text-xs px-3.5 py-1.5 rounded-full border-2 border-stone-900 shadow-2xl animate-bounce">
          😤 “ARAMA TAMAM!”
        </div>
      )}
    </div>
  );
};
