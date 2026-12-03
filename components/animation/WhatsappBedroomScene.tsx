import React from 'react';
import { CharacterKiz } from './CharacterKiz';
import { CharacterZekai } from './CharacterZekai';
import { Viseme } from '../../types/animation';

interface WhatsappBedroomSceneProps {
  currentTime: number; // 0.0 to 9.0
}

export const WhatsappBedroomScene: React.FC<WhatsappBedroomSceneProps> = ({ currentTime }) => {
  // Phase 1 (0.0s - 2.2s): Girl in bed with WhatsApp
  // Phase 2 (2.2s - 4.8s): Zekai at night desk browsing cars
  // Phase 3 (4.8s - 6.5s): Girl dreaming in bed
  // Phase 4 (6.5s - 9.0s): Zekai in dark with starry car-obsessed eyes
  const isGirlScene = (currentTime >= 0 && currentTime < 2.2) || (currentTime >= 4.8 && currentTime < 6.5);
  const isZekaiDark = currentTime >= 8.2;

  // Lip-sync visemes
  const kizViseme: Viseme = (currentTime > 0.2 && currentTime < 2.1) ? 'open_a' : 'dreamy_smile';
  const zekaiViseme: Viseme = (currentTime > 2.4 && currentTime < 4.6) || (currentTime > 6.7 && currentTime < 8.5) ? 'open_e' : 'closed';

  if (isGirlScene) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#312E81] via-[#4338CA] to-[#1E1B4B] flex flex-col justify-end select-none">
        {/* Cozy Night Bedroom Background */}
        <div className="absolute inset-0">
          {/* Night Window with Stars */}
          <div className="absolute top-8 right-8 w-24 h-36 bg-[#0F172A] border-4 border-amber-900/60 rounded-t-xl overflow-hidden">
            <div className="w-1 h-1 bg-white rounded-full absolute top-4 left-6 animate-ping" />
            <div className="w-1.5 h-1.5 bg-yellow-200 rounded-full absolute top-10 right-4" />
            <div className="w-6 h-6 bg-amber-100 rounded-full absolute top-5 right-6 opacity-80" />
          </div>

          {/* Wooden Bed Headboard */}
          <div className="absolute bottom-28 left-4 right-4 h-72 bg-[#78350F] rounded-t-3xl border-4 border-[#451A03] shadow-2xl" />

          {/* Large Soft Bed Pillow */}
          <div className="absolute bottom-40 left-10 right-10 h-28 bg-[#F8FAFC] rounded-2xl border-2 border-stone-300 shadow-md rotate-[-2deg]" />

          {/* Blanket Drape */}
          <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A] rounded-t-3xl border-t-4 border-stone-800 z-20 shadow-2xl" />
        </div>

        {/* Girl lying comfortably in bed */}
        <div className="relative z-10 flex flex-col items-center pb-24">
          <CharacterKiz
            emotion="romantic_dreamy"
            viseme={kizViseme}
            hairStyle="waves"
            isDrinking={false}
            isHoldingPhone={true}
            scale={1.3}
          />
        </div>

        {/* WhatsApp Chat Floating Phone Overlay (matching Video 1!) */}
        <div className="absolute top-24 left-6 w-52 bg-[#075E54] border-2 border-stone-800 rounded-2xl shadow-2xl overflow-hidden z-30 animate-slideUp">
          {/* WhatsApp Header */}
          <div className="px-3 py-2 bg-[#075E54] border-b border-[#128C7E] flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-amber-400 text-stone-900 font-bold text-[9px] flex items-center justify-center">
                Z
              </div>
              <div>
                <span className="font-bold text-[10px] block leading-tight">Aşkım ❤️</span>
                <span className="text-[8px] text-emerald-200 block leading-none">Çevrimiçi</span>
              </div>
            </div>
            <div className="flex gap-1.5 text-xs opacity-75">
              <span>📞</span>
              <span>⋮</span>
            </div>
          </div>

          {/* WhatsApp Chat Body */}
          <div className="p-2.5 bg-[#ECE5DD] space-y-2 text-[9px] text-stone-900">
            {/* Incoming message */}
            <div className="bg-white p-1.5 rounded-lg rounded-tl-none shadow-sm max-w-[85%] border border-stone-200">
              <p className="leading-snug">Uyumadın mı hala?</p>
              <span className="text-[7px] text-stone-400 block text-right">01:57</span>
            </div>

            {/* Sent message */}
            <div className="bg-[#DCF8C6] p-1.5 rounded-lg rounded-tr-none shadow-sm ml-auto max-w-[85%] border border-stone-200">
              <p className="leading-snug">Geç yazıyorsan kesin aşık olmuşsundur...</p>
              <div className="flex items-center justify-end gap-0.5 text-[7px] text-stone-400">
                <span>02:01</span>
                <span className="text-blue-500 font-bold">✓✓</span>
              </div>
            </div>

            {/* Typing indicator */}
            <div className="bg-white p-1.5 rounded-lg shadow-sm w-16 flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ZEKAİ AT NIGHT DESK (Car Obsession Scene)
  return (
    <div className={`relative w-full h-full overflow-hidden flex flex-col justify-end select-none transition-colors duration-500 ${isZekaiDark ? 'bg-black' : 'bg-[#0F172A]'}`}>
      {/* Night Room Background */}
      {!isZekaiDark && (
        <div className="absolute inset-0">
          {/* Night window */}
          <div className="absolute top-12 left-10 w-36 h-48 bg-[#020617] border-4 border-stone-800 rounded-t-xl overflow-hidden">
            <div className="w-1 h-1 bg-white rounded-full absolute top-6 left-12" />
            <div className="w-1 h-1 bg-yellow-200 rounded-full absolute top-16 left-6" />
          </div>

          {/* Warm Desk Lamp Beam */}
          <div className="absolute top-28 right-8 w-24 h-48 bg-amber-400/20 rotate-[-25deg] blur-md pointer-events-none" />

          {/* Desk Surface */}
          <div className="absolute bottom-0 w-full h-36 bg-[#78350F] border-t-4 border-stone-900 shadow-2xl z-10" />

          {/* Laptop on desk */}
          <div className="absolute bottom-16 left-12 w-28 h-18 bg-stone-800 border-2 border-stone-700 rounded-t shadow-lg z-20">
            <div className="w-full h-full bg-cyan-900/60 p-1">
              <div className="w-full h-2 bg-yellow-400 rounded-sm mb-1" />
              <div className="w-16 h-1.5 bg-white/40 rounded-sm mb-1" />
              <div className="w-20 h-1.5 bg-white/40 rounded-sm" />
            </div>
          </div>
        </div>
      )}

      {/* Screen Glow Effect on Zekai's Face in Darkness */}
      {isZekaiDark && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />
      )}

      {/* Zekai Character: In Orange T-Shirt, Eyes Glued to Phone */}
      <div className="relative z-20 flex flex-col items-center pb-12">
        <CharacterZekai
          emotion="car_obsessed"
          viseme={zekaiViseme}
          hairState="full"
          pupilScale={currentTime > 6.5 ? 1.4 : 1.1} // Huge starry car-buyer eyes!
          eyebrowsOffset={-6}
          sweatDrop={currentTime > 2.5}
          capeVisible={false} // Orange t-shirt
          scale={1.3}
        />
      </div>

      {/* Sahibinden Second-hand Car Listing Pop-up badge */}
      <div className="absolute top-20 right-6 z-30 bg-[#FACC15] border-2 border-stone-900 text-stone-950 p-2.5 rounded-xl shadow-2xl max-w-[200px] animate-bounce">
        <div className="flex items-center gap-1.5 font-black text-[10px] uppercase border-b border-stone-900/30 pb-1 mb-1">
          <span>🚗 SAHİBİNDEN</span>
          <span className="bg-red-600 text-white px-1 rounded text-[8px]">YENİ İLAN</span>
        </div>
        <p className="text-[10px] font-bold leading-tight">
          2015 1.6 TDI Dizel Manuel
        </p>
        <span className="text-[9px] font-black text-emerald-800 block mt-0.5">
          “KAZASIZ BOYASIZ DEĞİŞENSİZ”
        </span>
      </div>
    </div>
  );
};
