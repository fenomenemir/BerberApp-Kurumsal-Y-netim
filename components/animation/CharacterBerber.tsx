import React from 'react';
import { BerberPose, Viseme } from '../../types/animation';

interface CharacterBerberProps {
  pose?: BerberPose;
  isTalking?: boolean;
  viseme?: Viseme;
  scissorAngle?: number; // for open/close animation
  brushOffset?: { x: number; y: number };
  handPosition?: { x: number; y: number };
  scale?: number;
  className?: string;
}

export const CharacterBerber: React.FC<CharacterBerberProps> = ({
  pose = 'cutting',
  isTalking = false,
  viseme = 'closed',
  scissorAngle = 15,
  brushOffset = { x: 0, y: 0 },
  scale = 1.0,
  className = '',
}) => {
  const skinColor = '#F2BA91';
  const shadowSkinColor = '#DE9A6E';
  const hairDark = '#1C1917';
  const apronColor = '#0F172A';
  const shirtColor = '#E2E8F0';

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
        <linearGradient id="berberSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skinColor} />
          <stop offset="100%" stopColor={shadowSkinColor} />
        </linearGradient>
      </defs>

      {/* Berber Body / Apron */}
      <g>
        {/* Shoulders / Torso */}
        <path
          d="M 40 280 L 60 170 C 70 148, 170 148, 180 170 L 200 280 Z"
          fill={shirtColor}
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Apron */}
        <path
          d="M 75 168 L 165 168 L 175 280 L 65 280 Z"
          fill={apronColor}
          stroke="#18181B"
          strokeWidth="3"
        />
        {/* Apron Straps */}
        <line x1="88" y1="168" x2="105" y2="148" stroke="#334155" strokeWidth="3.5" />
        <line x1="152" y1="168" x2="135" y2="148" stroke="#334155" strokeWidth="3.5" />
        {/* Apron Pocket */}
        <rect x="90" y="210" width="60" height="45" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="2" />
        {/* Barber Comb sticking out of pocket */}
        <path d="M 125 195 L 145 195 L 145 220 L 125 220 Z" fill="#EF4444" stroke="#18181B" strokeWidth="2" />
        <line x1="128" y1="195" x2="128" y2="208" stroke="#FFFFFF" strokeWidth="1.2" />
        <line x1="132" y1="195" x2="132" y2="208" stroke="#FFFFFF" strokeWidth="1.2" />
        <line x1="136" y1="195" x2="136" y2="208" stroke="#FFFFFF" strokeWidth="1.2" />
        <line x1="140" y1="195" x2="140" y2="208" stroke="#FFFFFF" strokeWidth="1.2" />

        {/* Neck */}
        <path
          d="M 104 122 L 104 152 C 104 156, 136 156, 136 152 L 136 122 Z"
          fill="url(#berberSkin)"
          stroke="#18181B"
          strokeWidth="3"
        />
      </g>

      {/* Head */}
      <g>
        {/* Ears */}
        <ellipse cx="82" cy="98" rx="7" ry="11" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
        <ellipse cx="158" cy="98" rx="7" ry="11" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />

        {/* Barber Comb tucked behind right ear */}
        <g transform="rotate(-25, 160, 90)">
          <rect x="156" y="74" width="8" height="24" rx="2" fill="#3B82F6" stroke="#18181B" strokeWidth="1.5" />
          <line x1="156" y1="78" x2="164" y2="78" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="156" y1="82" x2="164" y2="82" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="156" y1="86" x2="164" y2="86" stroke="#FFFFFF" strokeWidth="1" />
        </g>

        {/* Face Contour (slightly rounded, friendly Turkish barber face) */}
        <path
          d="M 86 92 C 86 64, 154 64, 154 92 C 154 122, 142 142, 120 144 C 98 142, 86 122, 86 92 Z"
          fill={skinColor}
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Hair (Slick, side-parted barber haircut) */}
        <path
          d="M 84 88 C 80 50, 102 38, 124 38 C 146 38, 160 50, 156 88 C 152 78, 146 76, 140 76 C 130 68, 110 68, 98 76 C 92 74, 88 80, 84 88 Z"
          fill={hairDark}
          stroke="#18181B"
          strokeWidth="3"
        />
        {/* Graying temples for experienced master barber look */}
        <path d="M 86 86 C 88 78, 92 78, 95 82" stroke="#94A3B8" strokeWidth="2" fill="none" />
        <path d="M 154 86 C 152 78, 148 78, 145 82" stroke="#94A3B8" strokeWidth="2" fill="none" />

        {/* Friendly Eyebrows */}
        <path d="M 94 77 Q 104 74 112 79" stroke="#18181B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M 128 79 Q 136 74 146 77" stroke="#18181B" strokeWidth="3.2" fill="none" strokeLinecap="round" />

        {/* Eyes (Smiling crinkles) */}
        <g>
          {/* Left Eye */}
          <path d="M 96 89 Q 104 84 112 89" stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="104" cy="89" r="3.8" fill="#18181B" />
          {/* Laugh lines */}
          <path d="M 93 88 L 90 91" stroke="#DE9A6E" strokeWidth="1.5" strokeLinecap="round" />

          {/* Right Eye */}
          <path d="M 128 89 Q 136 84 144 89" stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="136" cy="89" r="3.8" fill="#18181B" />
          <path d="M 147 88 L 150 91" stroke="#DE9A6E" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Nose */}
        <path
          d="M 119 86 L 123 104 L 115 106"
          stroke="#18181B"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Stylized Turkish Barber Mustache */}
        <g>
          <path
            d="M 120 114 C 114 109, 98 109, 94 118 C 98 122, 114 122, 120 117 C 126 122, 142 122, 146 118 C 142 109, 126 109, 120 114 Z"
            fill={hairDark}
            stroke="#18181B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Mouth (Behind mustache) */}
        {isTalking || viseme !== 'closed' ? (
          <ellipse cx="120" cy="126" rx="7" ry="5" fill="#7F1D1D" stroke="#18181B" strokeWidth="2" />
        ) : (
          <path d="M 112 125 Q 120 131 128 125" stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}
      </g>

      {/* POSE 1: Rapid Scissor Cutting Action (Sahne 1) */}
      {pose === 'cutting' && (
        <g transform="translate(145, 120)">
          {/* Barber Arm */}
          <path
            d="M 25 60 Q 20 20 0 0"
            stroke={skinColor}
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 25 60 Q 20 20 0 0"
            stroke="#18181B"
            strokeWidth="3"
            fill="none"
          />

          {/* Hand holding Scissors */}
          <ellipse cx="-4" cy="-2" rx="9" ry="8" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />

          {/* Chrome Scissors with dynamic angle snip */}
          <g transform="translate(-14, -8) rotate(-45)">
            {/* Blade 1 */}
            <g transform={`rotate(${scissorAngle}, 0, 0)`}>
              <path d="M 0 0 L -38 -4 L -38 -1 Z" fill="#E2E8F0" stroke="#18181B" strokeWidth="2" />
              {/* Finger loop */}
              <circle cx="14" cy="6" r="8" fill="none" stroke="#18181B" strokeWidth="3" />
            </g>
            {/* Blade 2 */}
            <g transform={`rotate(${-scissorAngle}, 0, 0)`}>
              <path d="M 0 0 L -38 4 L -38 1 Z" fill="#CBD5E1" stroke="#18181B" strokeWidth="2" />
              {/* Finger loop */}
              <circle cx="14" cy="-6" r="8" fill="none" stroke="#18181B" strokeWidth="3" />
            </g>
            {/* Scissor Pivot screw */}
            <circle cx="0" cy="0" r="2.5" fill="#3B82F6" stroke="#18181B" strokeWidth="1" />
          </g>
        </g>
      )}

      {/* POSE 2: Ense Fırçası / Neck Duster Brush (Sahne 2) */}
      {pose === 'dusting_proud' && (
        <g transform={`translate(${110 + brushOffset.x}, ${140 + brushOffset.y})`}>
          {/* Hand holding brush */}
          <ellipse cx="20" cy="10" rx="9" ry="8" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
          {/* Arm coming from right */}
          <path d="M 60 50 Q 40 30 20 10" stroke={skinColor} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M 60 50 Q 40 30 20 10" stroke="#18181B" strokeWidth="3" fill="none" />

          {/* Wooden Brush Handle */}
          <path d="M 22 10 L 8 4 L 4 12 L 18 18 Z" fill="#B45309" stroke="#18181B" strokeWidth="2" />
          {/* Chrome ferrule */}
          <rect x="0" y="2" width="6" height="14" rx="1" fill="#E2E8F0" stroke="#18181B" strokeWidth="1.5" />
          {/* Fluffy Horsehair / Bristles with Talcum powder dust puffs */}
          <path
            d="M 0 3 C -14 0, -22 5, -24 9 C -22 13, -14 18, 0 15 Z"
            fill="#FEF08A"
            stroke="#18181B"
            strokeWidth="2"
          />
          {/* Powder dust particles */}
          <circle cx="-28" cy="6" r="1.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="-32" cy="12" r="2" fill="#FFFFFF" opacity="0.6" />
          <circle cx="-24" cy="16" r="1.2" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}

      {/* POSE 3: Smiling / Thumbs Up (Sahne 3) */}
      {pose === 'smiling_admire' && (
        <g transform="translate(155, 140)">
          {/* Hand with thumbs up */}
          <path d="M 35 45 Q 20 20 0 10" stroke={skinColor} strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M 35 45 Q 20 20 0 10" stroke="#18181B" strokeWidth="3" fill="none" />

          {/* Fist with upright thumb */}
          <rect x="-8" y="2" width="16" height="14" rx="4" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
          <path d="M -4 2 L -4 -12 Q 2 -14 2 -6 L 2 2 Z" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
};
