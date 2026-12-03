import React from 'react';
import { Instagram } from 'lucide-react';

interface OutroCardProps {
  question?: string;
  handle?: string;
}

export const OutroCard: React.FC<OutroCardProps> = ({
  question = 'Böyle olanlar var mı? 😂',
  handle = '@cakalzekai',
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center p-6 select-none bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600">
      {/* Dynamic Sunburst Rainbow Rays */}
      <div
        className="absolute inset-0 opacity-40 animate-spin"
        style={{
          animationDuration: '20s',
          backgroundImage:
            'repeating-conic-gradient(from 0deg, #F59E0B 0deg 15deg, #EC4899 15deg 30deg, #8B5CF6 30deg 45deg, #3B82F6 45deg 60deg, #10B981 60deg 75deg, #EF4444 75deg 90deg)',
        }}
      />

      {/* Floating Laughing Emojis (from Video 2!) */}
      <div className="absolute top-12 left-8 text-3xl animate-bounce" style={{ animationDuration: '1.2s' }}>
        😂
      </div>
      <div className="absolute top-20 right-10 text-4xl animate-bounce" style={{ animationDuration: '1.5s', animationDelay: '0.2s' }}>
        🤣
      </div>
      <div className="absolute bottom-28 left-10 text-4xl animate-bounce" style={{ animationDuration: '1.4s', animationDelay: '0.4s' }}>
        😎
      </div>
      <div className="absolute bottom-24 right-8 text-3xl animate-bounce" style={{ animationDuration: '1.1s', animationDelay: '0.6s' }}>
        😂
      </div>
      <div className="absolute top-1/3 left-6 text-2xl animate-pulse">
        💥
      </div>
      <div className="absolute top-1/3 right-6 text-2xl animate-pulse">
        ✨
      </div>

      {/* Center Punchline Glowing Box */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md border-4 border-amber-300 rounded-3xl p-6 shadow-2xl text-center max-w-[280px] rotate-[-2deg] animate-slideUp">
        <div className="text-4xl mb-2">😂</div>
        <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight leading-snug drop-shadow-sm">
          {question}
        </h2>
      </div>

      {/* Instagram Official Creator Banner */}
      <div className="relative z-10 mt-8 flex items-center gap-2 bg-black/70 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl">
        <Instagram className="w-4 h-4 text-pink-400" />
        <span className="text-xs font-black text-white tracking-wide">
          {handle}
        </span>
      </div>
    </div>
  );
};
