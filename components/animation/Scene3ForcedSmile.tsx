import React from 'react';
import { CharacterZekai } from './CharacterZekai';
import { CharacterBerber } from './CharacterBerber';
import { Viseme } from '../../types/animation';

interface Scene3ForcedSmileProps {
  currentTime: number; // 9.0 to 13.0
}

export const Scene3ForcedSmile: React.FC<Scene3ForcedSmileProps> = ({ currentTime }) => {
  // Eye twitch timing: rapid micro-jitters at 9.2s - 9.5s and 9.7s - 10.0s
  const isTwitching =
    (currentTime >= 9.2 && currentTime <= 9.45) ||
    (currentTime >= 9.7 && currentTime <= 9.95);

  // Quick blink at 10.0s - 10.15s
  const isBlinking = currentTime >= 10.0 && currentTime <= 10.15;

  // Gradual smile struggle: from stunned mouth to forced teeth-clenching smile
  const smileProgress = Math.min(1.0, Math.max(0, (currentTime - 9.4) / 0.8));

  // Zekai speech: "Eline sağlık abi... Çok... değişik oldu." (9.8s to 12.8s)
  // Syllables:
  // 9.8 - 10.2: "E-li-ne" (open_e)
  // 10.2 - 10.7: "sağ-lık" (open_a)
  // 10.7 - 11.3: "a-bi..." (open_a -> closed)
  // 11.4 - 11.9: "Çok..." (round_o)
  // 12.0 - 12.4: "de-ği-şik" (open_e)
  // 12.4 - 12.8: "ol-du." (round_o -> forced_smile)
  let zekaiViseme: Viseme = 'forced_smile';
  if (currentTime < 9.6) {
    zekaiViseme = smileProgress > 0.5 ? 'forced_smile' : 'nervous_wobble';
  } else if (currentTime >= 9.8 && currentTime < 10.2) {
    zekaiViseme = 'open_e';
  } else if (currentTime >= 10.2 && currentTime < 10.7) {
    zekaiViseme = 'open_a';
  } else if (currentTime >= 10.7 && currentTime < 11.3) {
    zekaiViseme = 'open_a';
  } else if (currentTime >= 11.3 && currentTime < 11.4) {
    zekaiViseme = 'closed';
  } else if (currentTime >= 11.4 && currentTime < 11.9) {
    zekaiViseme = 'round_o';
  } else if (currentTime >= 12.0 && currentTime < 12.4) {
    zekaiViseme = 'open_e';
  } else if (currentTime >= 12.4 && currentTime < 12.8) {
    zekaiViseme = 'round_o';
  } else {
    zekaiViseme = 'forced_smile';
  }

  // Camera close-up framing
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#F5EBE1] to-[#EAD9C8] flex flex-col items-center justify-end select-none">
      {/* Background Barber Shop with cinematic mirror rim reflection */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full opacity-10"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #854D0E 0px, #854D0E 2px, transparent 2px, transparent 36px)',
          }}
        />

        {/* Close-up Mirror Frame with soft ambient glow */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[92%] h-[78%] border-[8px] border-[#78350F] rounded-t-3xl bg-gradient-to-b from-sky-100/95 to-sky-50/80 shadow-2xl overflow-hidden">
          {/* Subtle reflection vignette */}
          <div className="absolute inset-0 bg-radial from-transparent to-amber-900/10 pointer-events-none" />
          <div className="absolute -top-10 -left-10 w-52 h-96 bg-white/40 rotate-45 pointer-events-none" />
        </div>
      </div>

      {/* CHARACTERS LAYER (Close-Up Framing for Maximum Facial Comedy) */}
      <div className="relative w-full h-[85%] z-20 flex items-end justify-center pointer-events-none">
        {/* Berber in background: Grinning happily with thumbs up */}
        <div className="absolute bottom-20 translate-x-16 z-10 opacity-90 scale-90">
          <CharacterBerber
            pose="smiling_admire"
            isTalking={false}
            scale={0.95}
          />
        </div>

        {/* Zekai in Front: Close-Up, Shaved Buzzcut + 3 Hairs, Eye Twitching, Forced Smile */}
        <div className="absolute bottom-[-10px] z-20">
          <CharacterZekai
            emotion="forced_smile"
            viseme={zekaiViseme}
            hairState="shaved"
            isBlinking={isBlinking}
            isTwitching={isTwitching}
            pupilScale={0.7} // still somewhat shocked/constrained pupils
            eyebrowsOffset={-2}
            sweatDrop={true}
            headTilt={isTwitching ? -1.5 : 0}
            capeVisible={true}
            scale={1.38} // Close up zoom
          />
        </div>
      </div>

      {/* Eye Twitch Onomatopoeia Comic indicator */}
      {isTwitching && (
        <div className="absolute top-[42%] left-10 z-30 font-black italic text-amber-950 text-xs bg-amber-200 border-2 border-stone-900 px-2 py-0.5 rounded shadow animate-bounce">
          SEĞİR!
        </div>
      )}

      {/* Forced polite sweat drops */}
      <div className="absolute top-[32%] right-14 z-30 pointer-events-none">
        <span className="text-xl animate-pulse">💧</span>
      </div>
    </div>
  );
};
