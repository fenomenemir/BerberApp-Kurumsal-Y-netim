import React from 'react';
import { KizEmotion, Viseme } from '../../types/animation';

interface CharacterKizProps {
  emotion?: KizEmotion;
  viseme?: Viseme;
  hairStyle?: 'waves' | 'bun';
  isDrinking?: boolean;
  isHoldingPhone?: boolean;
  scale?: number;
  className?: string;
}

export const CharacterKiz: React.FC<CharacterKizProps> = ({
  emotion = 'drinking_coffee',
  viseme = 'closed',
  hairStyle = 'bun',
  isDrinking = false,
  isHoldingPhone = true,
  scale = 1.0,
  className = '',
}) => {
  const skin = '#FCE7D6';
  const shadowSkin = '#F3C5A8';
  const hairDark = '#854D0E';
  const hairAuburn = '#B45309';
  const sweaterColor = '#7DD3FC'; // Turquoise cozy knit sweater from Video 2
  const pajamasColor = '#FFFFFF'; // White silk pajamas from Video 1

  const isAngry = emotion === 'angry_steaming';
  const isDreamy = emotion === 'romantic_dreamy';

  return (
    <svg
      viewBox="0 0 240 280"
      className={`overflow-visible select-none ${className}`}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
      }}
    >
      <defs>
        <linearGradient id="kizHairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hairAuburn} />
          <stop offset="100%" stopColor={hairDark} />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* ANGRY STEAM PUFFS (from Video 2!) */}
      {isAngry && (
        <g className="animate-bounce" style={{ animationDuration: '0.8s' }}>
          {/* Left steam puff */}
          <path
            d="M 50 45 Q 38 35 44 24 Q 52 20 60 28 Q 66 18 78 22 Q 82 32 72 38 Z"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="2.5"
            opacity="0.9"
          />
          {/* Japanese Anime Cross Anger Vein symbol */}
          <g transform="translate(162, 50)">
            <path d="M -8 -4 L -8 8 M 4 -4 L 4 8" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M -12 0 L 8 0 M -12 4 L 8 4" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* Torso & Clothes */}
      <g>
        {hairStyle === 'bun' ? (
          // Video 2: Turquoise cozy sweater
          <g>
            <path
              d="M 45 280 L 60 170 C 70 148, 170 148, 180 170 L 195 280 Z"
              fill={sweaterColor}
              stroke="#18181B"
              strokeWidth="3"
            />
            {/* Round sweater collar */}
            <path d="M 96 150 Q 120 168 144 150" stroke="#18181B" strokeWidth="3" fill="none" />
          </g>
        ) : (
          // Video 1: White silk pajamas
          <g>
            <path
              d="M 45 280 L 60 170 C 70 148, 170 148, 180 170 L 195 280 Z"
              fill={pajamasColor}
              stroke="#18181B"
              strokeWidth="3"
            />
            {/* Pajamas lapel collar */}
            <path d="M 90 148 L 120 185 L 150 148" stroke="#18181B" strokeWidth="2.5" fill="none" />
            <circle cx="120" cy="205" r="2.5" fill="#CBD5E1" />
            <circle cx="120" cy="235" r="2.5" fill="#CBD5E1" />
          </g>
        )}

        {/* Neck */}
        <path
          d="M 106 122 L 106 152 C 106 156, 134 156, 134 152 L 134 122 Z"
          fill={skin}
          stroke="#18181B"
          strokeWidth="3"
        />
        {/* Neck shadow under chin */}
        <path d="M 106 122 Q 120 134 134 122 Z" fill={shadowSkin} />
      </g>

      {/* Head & Ears */}
      <g>
        {/* Ears */}
        <ellipse cx="80" cy="98" rx="6" ry="10" fill={skin} stroke="#18181B" strokeWidth="2.5" />
        <ellipse cx="160" cy="98" rx="6" ry="10" fill={skin} stroke="#18181B" strokeWidth="2.5" />

        {/* Face contour */}
        <path
          d="M 84 92 C 84 62, 156 62, 156 92 C 156 122, 142 142, 120 144 C 98 142, 84 122, 84 92 Z"
          fill={skin}
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Cute blush cheeks */}
        <ellipse cx="94" cy="110" rx="8" ry="4.5" fill="#FDA4AF" opacity="0.6" />
        <ellipse cx="146" cy="110" rx="8" ry="4.5" fill="#FDA4AF" opacity="0.6" />

        {/* Eyebrows */}
        {isAngry ? (
          // Annoyed / narrowed eyebrows
          <g>
            <path d="M 92 78 L 112 84" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 148 78 L 128 84" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ) : (
          // Gentle curved feminine eyebrows
          <g>
            <path d="M 92 78 Q 102 72 114 78" stroke="#18181B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 126 78 Q 138 72 148 78" stroke="#18181B" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* Eyes */}
        {isAngry ? (
          // Narrowed side-eye squint
          <g>
            <path d="M 94 88 Q 104 84 114 90" stroke="#18181B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="106" cy="90" r="3.2" fill="#18181B" />
            <path d="M 126 90 Q 136 84 146 88" stroke="#18181B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="134" cy="90" r="3.2" fill="#18181B" />
          </g>
        ) : isDreamy ? (
          // Big sparkly romantic anime eyes
          <g>
            <ellipse cx="104" cy="88" rx="8.5" ry="7.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <ellipse cx="105" cy="88" rx="6" ry="6" fill="#854D0E" />
            <ellipse cx="105" cy="88" rx="3.8" ry="3.8" fill="#18181B" />
            <circle cx="103" cy="85" r="2.2" fill="#FFFFFF" />
            <circle cx="107" cy="90" r="1.2" fill="#FFFFFF" />

            <ellipse cx="136" cy="88" rx="8.5" ry="7.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <ellipse cx="135" cy="88" rx="6" ry="6" fill="#854D0E" />
            <ellipse cx="135" cy="88" rx="3.8" ry="3.8" fill="#18181B" />
            <circle cx="133" cy="85" r="2.2" fill="#FFFFFF" />
            <circle cx="137" cy="90" r="1.2" fill="#FFFFFF" />

            {/* Eyelashes */}
            <path d="M 94 84 L 90 80 M 96 82 L 94 77" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
            <path d="M 146 84 L 150 80 M 144 82 L 146 77" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : (
          // Normal friendly brown eyes
          <g>
            <ellipse cx="104" cy="88" rx="7.5" ry="6.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="105" cy="88" r="4.5" fill="#854D0E" />
            <circle cx="105" cy="88" r="2.8" fill="#18181B" />
            <circle cx="103" cy="86" r="1.5" fill="#FFFFFF" />

            <ellipse cx="136" cy="88" rx="7.5" ry="6.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="135" cy="88" r="4.5" fill="#854D0E" />
            <circle cx="135" cy="88" r="2.8" fill="#18181B" />
            <circle cx="133" cy="86" r="1.5" fill="#FFFFFF" />
          </g>
        )}

        {/* Small cute nose */}
        <path d="M 120 90 L 121 104 L 117 106" stroke="#18181B" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* Mouth */}
        {isAngry ? (
          // Wavy frustrated mouth ("Arama tamam konuşamıyorsun")
          <path d="M 112 125 Q 116 122 120 125 Q 124 128 128 124" stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : viseme === 'open_a' || viseme === 'open_e' ? (
          <path d="M 114 123 Q 120 120 126 123 Q 124 133 120 133 Q 116 133 114 123 Z" fill="#E11D48" stroke="#18181B" strokeWidth="2" />
        ) : (
          // Sweet gentle smile
          <path d="M 112 124 Q 120 130 128 124" stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}
      </g>

      {/* Hair Styles */}
      {hairStyle === 'bun' ? (
        // Video 2: Stylish High Top Bun
        <g>
          {/* Main Top Bun Ball */}
          <circle cx="120" cy="38" r="24" fill="url(#kizHairGrad)" stroke="#18181B" strokeWidth="3" />
          {/* Hair tie wrap */}
          <ellipse cx="120" cy="54" rx="14" ry="5" fill="#E11D48" stroke="#18181B" strokeWidth="2" />
          {/* Front bangs and side tendrils */}
          <path
            d="M 84 85 C 80 50, 102 44, 120 44 C 138 44, 160 50, 156 85 C 150 72, 142 66, 134 68 C 122 62, 110 62, 102 68 C 96 66, 88 72, 84 85 Z"
            fill="url(#kizHairGrad)"
            stroke="#18181B"
            strokeWidth="3"
          />
          {/* Side tendril hanging in front of ear */}
          <path d="M 88 88 Q 84 105 86 118" stroke="#854D0E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 152 88 Q 156 105 154 118" stroke="#854D0E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        // Video 1: Soft Auburn Wavy Hair flowing on shoulders
        <g>
          <path
            d="M 80 92 C 72 48, 100 36, 120 36 C 140 36, 168 48, 160 92 C 168 115, 172 150, 162 175 C 155 160, 154 140, 156 125 C 150 110, 144 80, 120 78 C 96 80, 90 110, 84 125 C 86 140, 85 160, 78 175 C 68 150, 72 115, 80 92 Z"
            fill="url(#kizHairGrad)"
            stroke="#18181B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Coffee Cup with Rising Steam (Video 2) */}
      {isDrinking && (
        <g transform="translate(100, 135)">
          {/* Coffee Mug */}
          <rect x="0" y="8" width="28" height="26" rx="4" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
          <path d="M 28 14 Q 38 18 28 26" stroke="#18181B" strokeWidth="2.5" fill="none" />
          {/* Rising steam curls */}
          <path d="M 8 2 Q 12 -6 8 -12" stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-pulse" />
          <path d="M 18 4 Q 22 -4 18 -10" stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-pulse" />
        </g>
      )}

      {/* Hand Holding Phone to Ear (Video 2) */}
      {isHoldingPhone && (
        <g transform="translate(150, 95)">
          {/* Phone Body */}
          <rect x="6" y="-12" width="16" height="34" rx="4" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
          {/* Cute hand fingers holding phone */}
          <ellipse cx="6" cy="6" rx="6" ry="8" fill={skin} stroke="#18181B" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
