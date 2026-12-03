import React from 'react';
import { Viseme, ZekaiEmotion } from '../../types/animation';

interface CharacterZekaiProps {
  emotion?: ZekaiEmotion;
  viseme?: Viseme;
  hairState?: 'full' | 'shaved' | 'beanie';
  isBlinking?: boolean;
  isTwitching?: boolean;
  pupilScale?: number; // 1.0 = normal, 0.3 = shocked pinprick
  eyebrowsOffset?: number; // Y offset (negative = raised high)
  eyebrowAngle?: number; // rotation
  sweatDrop?: boolean;
  shoulderShake?: number;
  headTilt?: number;
  capeVisible?: boolean;
  scale?: number;
  className?: string;
}

export const CharacterZekai: React.FC<CharacterZekaiProps> = ({
  emotion = 'neutral',
  viseme = 'closed',
  hairState = 'full',
  isBlinking = false,
  isTwitching = false,
  pupilScale = 1.0,
  eyebrowsOffset = 0,
  eyebrowAngle = 0,
  sweatDrop = false,
  shoulderShake = 0,
  headTilt = 0,
  capeVisible = true,
  scale = 1.0,
  className = '',
}) => {
  // Natural Turkish young adult skin tone & cel shading
  const skinColor = '#F6C8A4';
  const shadowSkinColor = '#E5AC82';
  const blushColor = '#F8A99B';
  const hairDarkColor = '#241B16';
  const hairHighlightColor = '#3A2C24';
  const capeColor = '#F3F4F6';
  const capeStripe = '#3B82F6';
  const beanieColor = '#1F2937';
  const beanieStripe = '#374151';

  // Dynamic eye and pupil parameters
  const pupilRadius = Math.max(2.2, 6.5 * pupilScale);
  const leftEyeTransform = isTwitching ? 'translate(-1, 0.5) scale(1, 0.75)' : isBlinking ? 'scale(1, 0.08)' : 'scale(1, 1)';
  const rightEyeTransform = isBlinking ? 'scale(1, 0.08)' : 'scale(1, 1)';

  // Eyebrow geometry based on emotion
  let leftBrowY = 70 + eyebrowsOffset;
  let rightBrowY = 70 + eyebrowsOffset;
  let leftBrowAngle = eyebrowAngle;
  let rightBrowAngle = -eyebrowAngle;

  if (emotion === 'worried') {
    leftBrowY -= 4;
    rightBrowY -= 4;
    leftBrowAngle = -12;
    rightBrowAngle = 12;
  } else if (emotion === 'shocked') {
    leftBrowY -= 12;
    rightBrowY -= 12;
    leftBrowAngle = 18;
    rightBrowAngle = -18;
  } else if (emotion === 'forced_smile') {
    leftBrowY -= 2;
    rightBrowY += 1;
    leftBrowAngle = isTwitching ? -16 : -8;
    rightBrowAngle = 8;
  }

  // Mouth viseme renderer
  const renderMouth = () => {
    switch (viseme) {
      case 'open_a':
        return (
          <g>
            <path d="M 90 128 Q 100 125 110 128 Q 108 142 100 142 Q 92 142 90 128 Z" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
            {/* Upper teeth */}
            <path d="M 93 128 Q 100 126 107 128 L 106 131 Q 100 130 94 131 Z" fill="#FFFFFF" />
            {/* Tongue */}
            <path d="M 96 138 Q 100 135 104 138 Q 100 141 96 138 Z" fill="#F87171" />
          </g>
        );
      case 'open_e':
        return (
          <g>
            <path d="M 88 128 Q 100 126 112 128 Q 110 137 100 137 Q 90 137 88 128 Z" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
            <path d="M 90 128 Q 100 127 110 128 L 109 132 Q 100 131 91 132 Z" fill="#FFFFFF" />
          </g>
        );
      case 'round_o':
        return (
          <g>
            <ellipse cx="100" cy="131" rx="6.5" ry="8" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
            <ellipse cx="100" cy="134" rx="4" ry="3.5" fill="#F87171" />
          </g>
        );
      case 'small_u':
        return (
          <g>
            <ellipse cx="100" cy="132" rx="4.5" ry="5.5" fill="#991B1B" stroke="#18181B" strokeWidth="2.5" />
          </g>
        );
      case 'shock_open':
        return (
          <g>
            <ellipse cx="100" cy="133" rx="7" ry="12" fill="#7F1D1D" stroke="#18181B" strokeWidth="2.5" />
            <path d="M 95 125 Q 100 124 105 125 Q 104 128 96 128 Z" fill="#FFFFFF" />
            <ellipse cx="100" cy="138" rx="4" ry="4" fill="#EF4444" />
          </g>
        );
      case 'forced_smile':
        return (
          <g>
            {/* Strained grimace smile showing clenched teeth */}
            <path
              d="M 85 129 C 90 123, 110 123, 115 129 C 114 136, 86 136, 85 129 Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="2.5"
            />
            {/* Center teeth separator line */}
            <path d="M 86 129.5 L 114 129.5" stroke="#18181B" strokeWidth="1.5" />
            <path d="M 94 125 L 94 134" stroke="#D1D5DB" strokeWidth="1" />
            <path d="M 100 124 L 100 135" stroke="#9CA3AF" strokeWidth="1.5" />
            <path d="M 106 125 L 106 134" stroke="#D1D5DB" strokeWidth="1" />
            {/* Strained cheek dimple creases */}
            <path d="M 82 126 Q 84 130 83 134" stroke="#18181B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M 118 126 Q 116 130 117 134" stroke="#18181B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'nervous_wobble':
        return (
          <path
            d="M 89 130 Q 94 133 97 129 Q 101 127 105 131 Q 109 130 111 128"
            stroke="#18181B"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        );
      case 'closed':
      default:
        if (emotion === 'worried') {
          return (
            <path
              d="M 90 131 Q 100 127 110 130"
              stroke="#18181B"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          );
        }
        return (
          <path
            d="M 91 130 Q 100 133 109 130"
            stroke="#18181B"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        );
    }
  };

  return (
    <svg
      viewBox="0 0 200 240"
      className={`overflow-visible select-none ${className}`}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
      }}
    >
      <defs>
        {/* Cel shading gradients */}
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skinColor} />
          <stop offset="100%" stopColor={shadowSkinColor} />
        </linearGradient>
        <filter id="sweatGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#38BDF8" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Main Rig Group with tilt and shoulder shrug */}
      <g transform={`rotate(${headTilt}, 100, 150)`}>
        {/* Cape or Torso/Shoulders */}
        <g transform={`translate(0, ${shoulderShake})`}>
          {capeVisible ? (
            // Barber Cape
            <g>
              {/* Cape Base draped over shoulders */}
              <path
                d="M 35 240 L 42 165 C 55 145, 145 145, 158 165 L 165 240 Z"
                fill={capeColor}
                stroke="#18181B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Classic barber vertical stripes */}
              <path d="M 65 158 L 55 240" stroke={capeStripe} strokeWidth="3.5" opacity="0.6" />
              <path d="M 85 153 L 80 240" stroke={capeStripe} strokeWidth="3.5" opacity="0.6" />
              <path d="M 100 152 L 100 240" stroke={capeStripe} strokeWidth="3.5" opacity="0.6" />
              <path d="M 115 153 L 120 240" stroke={capeStripe} strokeWidth="3.5" opacity="0.6" />
              <path d="M 135 158 L 145 240" stroke={capeStripe} strokeWidth="3.5" opacity="0.6" />

              {/* Cape collar clip tight around neck */}
              <path
                d="M 76 150 C 85 158, 115 158, 124 150 C 120 162, 80 162, 76 150 Z"
                fill="#CBD5E1"
                stroke="#18181B"
                strokeWidth="2.5"
              />
              <circle cx="100" cy="156" r="3" fill="#475569" />
            </g>
          ) : (
            // Casual Clothes (Scene 4 Street: stylish jacket/t-shirt)
            <g>
              <path
                d="M 40 240 L 50 172 C 60 152, 140 152, 150 172 L 160 240 Z"
                fill="#3B82F6"
                stroke="#18181B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* T-Shirt V-neck collar */}
              <path d="M 82 153 Q 100 175 118 153 Z" fill="#F8FAFC" stroke="#18181B" strokeWidth="2.5" />
              {/* Jacket Lapel lines */}
              <path d="M 68 165 L 82 240" stroke="#1E40AF" strokeWidth="2" />
              <path d="M 132 165 L 118 240" stroke="#1E40AF" strokeWidth="2" />
            </g>
          )}

          {/* Neck */}
          <path
            d="M 84 125 L 84 154 C 84 158, 116 158, 116 154 L 116 125 Z"
            fill="url(#skinGrad)"
            stroke="#18181B"
            strokeWidth="3"
          />
          {/* Shadow under chin */}
          <path d="M 84 125 Q 100 138 116 125 L 116 133 Q 100 144 84 133 Z" fill={shadowSkinColor} opacity="0.8" />
        </g>

        {/* Ears */}
        <g>
          {/* Left ear */}
          <ellipse cx="64" cy="98" rx="8" ry="12" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
          <path d="M 64 92 Q 68 97 65 104" stroke="#18181B" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Right ear */}
          <ellipse cx="136" cy="98" rx="8" ry="12" fill={skinColor} stroke="#18181B" strokeWidth="2.5" />
          <path d="M 136 92 Q 132 97 135 104" stroke="#18181B" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        {/* Head / Face Contour */}
        <path
          d="M 68 90 C 68 62, 132 62, 132 90 C 132 118, 118 140, 100 142 C 82 140, 68 118, 68 90 Z"
          fill={skinColor}
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Cheek blush */}
        <ellipse cx="78" cy="110" rx="6" ry="3.5" fill={blushColor} opacity="0.5" />
        <ellipse cx="122" cy="110" rx="6" ry="3.5" fill={blushColor} opacity="0.5" />

        {/* Eyebrows */}
        <g>
          {/* Left eyebrow */}
          <g transform={`rotate(${leftBrowAngle}, 84, ${leftBrowY})`}>
            <path
              d={`M 75 ${leftBrowY} Q 84 ${leftBrowY - 4} 93 ${leftBrowY + 1}`}
              stroke="#18181B"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          {/* Right eyebrow */}
          <g transform={`rotate(${rightBrowAngle}, 116, ${rightBrowY})`}>
            <path
              d={`M 107 ${rightBrowY + 1} Q 116 ${rightBrowY - 4} 125 ${rightBrowY}`}
              stroke="#18181B"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Eyes */}
        <g>
          {/* Left Eye */}
          <g transform={`translate(84, 88)`}>
            <g transform={leftEyeTransform} style={{ transformOrigin: '0px 0px' }}>
              {/* Sclera (White) */}
              <ellipse cx="0" cy="0" rx="8" ry="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
              {/* Pupil (Scales down dynamically in shock!) */}
              <circle
                cx={emotion === 'shocked' ? 0 : 0.5}
                cy={emotion === 'shocked' ? 0 : 0.5}
                r={pupilRadius}
                fill="#18181B"
              />
              {/* Light reflection speckle */}
              {pupilScale > 0.4 && <circle cx="-1.5" cy="-1.5" r="1.8" fill="#FFFFFF" />}
            </g>
          </g>

          {/* Right Eye */}
          <g transform={`translate(116, 88)`}>
            <g transform={rightEyeTransform} style={{ transformOrigin: '0px 0px' }}>
              <ellipse cx="0" cy="0" rx="8" ry="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
              <circle
                cx={emotion === 'shocked' ? 0 : -0.5}
                cy={emotion === 'shocked' ? 0 : 0.5}
                r={pupilRadius}
                fill="#18181B"
              />
              {pupilScale > 0.4 && <circle cx="-1.5" cy="-1.5" r="1.8" fill="#FFFFFF" />}
            </g>
          </g>
        </g>

        {/* Nose */}
        <g>
          <path
            d="M 99 92 L 102 108 L 96 110"
            stroke="#18181B"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Mouth */}
        {renderMouth()}

        {/* Hair Styles depending on hairState */}
        {hairState === 'full' && (
          // Sahne 1: Normal, bushy, stylish full hair
          <g>
            <path
              d="M 64 88 C 60 55, 78 36, 100 36 C 122 36, 140 55, 136 88 C 132 80, 126 78, 122 80 C 115 72, 108 72, 102 78 C 96 70, 85 70, 78 78 C 72 76, 66 80, 64 88 Z"
              fill={hairDarkColor}
              stroke="#18181B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Hair highlight strand */}
            <path
              d="M 82 45 Q 100 42 118 47"
              stroke={hairHighlightColor}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        )}

        {hairState === 'shaved' && (
          // Sahne 2 & 3: Buzz-cut / Shaved sides down to skin + 3 sad lone hairs on top!
          <g>
            {/* Shaved side stubble gradient zones */}
            <path
              d="M 67 92 C 67 75, 75 66, 85 64 L 85 78 C 76 79, 69 84, 67 92 Z"
              fill="#94A3B8"
              opacity="0.45"
            />
            <path
              d="M 133 92 C 133 75, 125 66, 115 64 L 115 78 C 124 79, 131 84, 133 92 Z"
              fill="#94A3B8"
              opacity="0.45"
            />
            {/* Micro stubble dots */}
            <circle cx="72" cy="78" r="0.8" fill="#475569" />
            <circle cx="76" cy="74" r="0.8" fill="#475569" />
            <circle cx="80" cy="70" r="0.8" fill="#475569" />
            <circle cx="128" cy="78" r="0.8" fill="#475569" />
            <circle cx="124" cy="74" r="0.8" fill="#475569" />
            <circle cx="120" cy="70" r="0.8" fill="#475569" />

            {/* Exactly 3 lonely, comical straggly hairs on top */}
            <g stroke="#18181B" strokeWidth="2.5" fill="none" strokeLinecap="round">
              {/* Hair 1 */}
              <path d="M 94 65 Q 92 52 88 46" />
              {/* Hair 2 */}
              <path d="M 100 64 Q 100 48 103 42" />
              {/* Hair 3 */}
              <path d="M 106 65 Q 109 53 114 47" />
            </g>
          </g>
        )}

        {hairState === 'beanie' && (
          // Sahne 4: Heavy dark winter wool beanie pulled right down to the eyebrows!
          <g>
            {/* Beanie main dome */}
            <path
              d="M 64 74 C 62 38, 138 38, 136 74 C 136 78, 64 78, 64 74 Z"
              fill={beanieColor}
              stroke="#18181B"
              strokeWidth="3"
            />
            {/* Thick folded cuff pulled down over forehead right above brows */}
            <rect
              x="62"
              y="68"
              width="76"
              height="15"
              rx="4"
              fill={beanieStripe}
              stroke="#18181B"
              strokeWidth="2.8"
            />
            {/* Knit ribs texture */}
            <line x1="72" y1="69" x2="72" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="82" y1="69" x2="82" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="92" y1="69" x2="92" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="102" y1="69" x2="102" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="112" y1="69" x2="112" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="122" y1="69" x2="122" y2="82" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="130" y1="69" x2="130" y2="82" stroke="#4B5563" strokeWidth="1.5" />

            {/* Pom-pom or beanie tip fold */}
            <ellipse cx="100" cy="42" rx="7" ry="5" fill="#374151" stroke="#18181B" strokeWidth="2" />
          </g>
        )}

        {/* Sweat drop for worry / shock / hot street */}
        {sweatDrop && (
          <path
            d="M 124 82 C 121 82, 119 86, 122 91 C 124 93, 126 93, 127 91 C 129 86, 126 82, 124 82 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="1.5"
            filter="url(#sweatGlow)"
          />
        )}

        {/* Shock Lines (Sahne 2) */}
        {emotion === 'shocked' && (
          <g stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <line x1="56" y1="70" x2="48" y2="64" />
            <line x1="53" y1="84" x2="44" y2="84" />
            <line x1="144" y1="70" x2="152" y2="64" />
            <line x1="147" y1="84" x2="156" y2="84" />
            <line x1="100" y1="36" x2="100" y2="26" />
          </g>
        )}
      </g>
    </svg>
  );
};
