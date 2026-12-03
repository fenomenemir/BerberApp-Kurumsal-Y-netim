import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Music, Volume2, VolumeX, Eye, EyeOff } from 'lucide-react';
import { DialogueLine } from '../../types/animation';

interface ReelsOverlayProps {
  currentTime: number;
  totalDuration: number;
  currentDialogue: DialogueLine | null;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenComments: () => void;
  overlayVisible: boolean;
  onToggleOverlayVisible: () => void;
  onSeek: (time: number) => void;
  hookText?: string;
  creatorHandle?: string;
}

export const ReelsOverlay: React.FC<ReelsOverlayProps> = ({
  currentTime,
  totalDuration,
  currentDialogue,
  isMuted,
  onToggleMute,
  onOpenComments,
  overlayVisible,
  onToggleOverlayVisible,
  onSeek,
  hookText,
  creatorHandle = '@cakalzekai',
}) => {
  const [likes, setLikes] = useState(142850);
  const [hasLiked, setHasLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasLiked) {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
      // Spawn floating heart
      const newHeart = { id: Date.now(), x: Math.random() * 20 - 10, y: 0 };
      setFloatingHearts((prev) => [...prev, newHeart]);
      setTimeout(() => {
        setFloatingHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, 1000);
    } else {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  // Active word in current dialogue for TikTok/Reels bouncing caption effect
  const activeWord = currentDialogue?.highlightWords?.find(
    (w) => currentTime >= w.start && currentTime <= w.end
  );

  return (
    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col justify-between">
      {/* Top Bar inside Reel */}
      <div className="p-4 flex flex-col gap-2 pointer-events-auto">
        <div className="flex items-center justify-between">
          {/* Aspect Ratio & Scene Indicator */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black tracking-wider uppercase bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-white/90 border border-white/10">
              9:16 REELS
            </span>
          </div>

          {/* Top Right Quick Controls */}
          <div className="flex items-center gap-2">
            {/* Toggle Overlay (Clean mode) */}
            <button
              onClick={onToggleOverlayVisible}
              className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-md text-white/90 flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10"
              title={overlayVisible ? 'Arayüzü Gizle' : 'Arayüzü Göster'}
            >
              {overlayVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            {/* Mute / Unmute */}
            <button
              onClick={onToggleMute}
              className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-md text-white/90 flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10"
              title={isMuted ? 'Sesi Aç' : 'Sesi Kapat'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Video Hook Bubble (like in Video 2: "Kocamı evde duran mumu niye yaktın diye arıyorumdur") */}
        {overlayVisible && hookText && (
          <div className="self-center bg-white/95 text-stone-900 border-2 border-stone-800 rounded-2xl px-3.5 py-1.5 shadow-2xl max-w-[90%] text-center mt-1 animate-slideUp">
            <p className="text-[11px] font-black tracking-tight leading-tight">
              {hookText}
            </p>
          </div>
        )}
      </div>

      {/* Share Toast */}
      {showShareToast && (
        <div className="self-center bg-stone-900/90 text-white text-xs font-semibold px-4 py-2 rounded-full border border-stone-700 shadow-2xl backdrop-blur-md animate-bounce pointer-events-auto">
          Reels bağlantısı kopyalandı! 🚀
        </div>
      )}

      {/* Center Dynamic Reels Subtitles (always legible, high-contrast TikTok/Reels style) */}
      <div className="px-6 mb-24 flex flex-col items-center justify-center text-center pointer-events-none min-h-[72px]">
        {currentDialogue && (
          <div className="flex flex-col items-center">
            {/* Speaker Tag */}
            <span
              className={`text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-widest mb-1 shadow-sm ${
                currentDialogue.character === 'Zekai'
                  ? 'bg-blue-600 text-white'
                  : 'bg-amber-500 text-stone-950'
              }`}
            >
              {currentDialogue.character}
            </span>

            {/* Subtitle Line with Bouncing Highlight */}
            <div className="bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 max-w-[280px] shadow-2xl">
              <p className="text-sm font-black text-white tracking-wide leading-snug drop-shadow-md">
                {currentDialogue.highlightWords ? (
                  currentDialogue.highlightWords.map((item, idx) => {
                    const isWordActive = activeWord?.word === item.word;
                    return (
                      <span
                        key={idx}
                        className={`inline-block mx-0.5 transition-transform duration-100 ${
                          isWordActive
                            ? 'text-yellow-300 scale-110 drop-shadow-[0_2px_8px_rgba(253,224,71,0.8)]'
                            : 'text-white'
                        }`}
                      >
                        {item.word}
                      </span>
                    );
                  })
                ) : (
                  <span>{currentDialogue.text}</span>
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Area: Author Metadata, Audio Track & Right Action Column */}
      {overlayVisible && (
        <div className="p-4 pb-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between pointer-events-auto">
          {/* Left Metadata */}
          <div className="flex-1 pr-4 space-y-2">
            {/* Author */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 p-0.5">
                <div className="w-full h-full rounded-full bg-stone-900 flex items-center justify-center text-xs font-black text-white">
                  Z
                </div>
              </div>
              <span className="text-xs font-bold text-white tracking-tight drop-shadow">
                @zekai_berberde
              </span>
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded border transition-colors ${
                  isFollowing
                    ? 'bg-transparent text-white/70 border-white/30'
                    : 'bg-white text-stone-900 border-white hover:bg-stone-200'
                }`}
              >
                {isFollowing ? 'Takiptesin' : 'Takip Et'}
              </button>
            </div>

            {/* Caption */}
            <p className="text-[11px] text-white/90 line-clamp-2 leading-relaxed drop-shadow">
              Türk gençlerinin berber kabusu: “Eline sağlık abi...” 🥲✂️ #berber #komedi #saçkesimi #keşfet
            </p>

            {/* Audio Track Tag */}
            <div className="flex items-center gap-1.5 text-[10px] text-white/80 font-medium">
              <Music className="w-3 h-3 text-white/90 animate-spin" style={{ animationDuration: '4s' }} />
              <div className="overflow-hidden w-40 whitespace-nowrap">
                <span className="inline-block animate-marquee">
                  Orijinal Ses — Eline Sağlık Abi (Zekai & Berber Selim)
                </span>
              </div>
            </div>
          </div>

          {/* Right Action Column */}
          <div className="flex flex-col items-center gap-4 relative">
            {/* Floating Hearts */}
            {floatingHearts.map((h) => (
              <div
                key={h.id}
                className="absolute -top-12 text-red-500 animate-floatHeart pointer-events-none"
                style={{ left: `${h.x}px` }}
              >
                <Heart className="w-6 h-6 fill-red-500" />
              </div>
            ))}

            {/* Like */}
            <button
              onClick={handleLike}
              className="flex flex-col items-center group transition-transform active:scale-125"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  hasLiked ? 'text-red-500' : 'text-white hover:text-red-400'
                }`}
              >
                <Heart className={`w-6 h-6 ${hasLiked ? 'fill-red-500' : ''}`} />
              </div>
              <span className="text-[10px] font-bold text-white drop-shadow">
                {(likes / 1000).toFixed(1)}B
              </span>
            </button>

            {/* Comments */}
            <button
              onClick={onOpenComments}
              className="flex flex-col items-center text-white hover:text-stone-300 transition-transform active:scale-110"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-white drop-shadow">3.4B</span>
            </button>

            {/* Bookmark */}
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className="flex flex-col items-center text-white hover:text-yellow-400 transition-transform active:scale-110"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <Bookmark className={`w-6 h-6 ${isBookmarked ? 'fill-yellow-400 text-yellow-400' : ''}`} />
              </div>
              <span className="text-[10px] font-bold text-white drop-shadow">Kaydet</span>
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex flex-col items-center text-white hover:text-blue-400 transition-transform active:scale-110"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-white drop-shadow">Paylaş</span>
            </button>

            {/* Spinning Audio Vinyl Disk */}
            <div className="w-8 h-8 rounded-full border-2 border-stone-900 bg-stone-950 flex items-center justify-center animate-spin shadow-lg" style={{ animationDuration: '3s' }}>
              <div className="w-3 h-3 rounded-full bg-amber-500 border border-white" />
            </div>
          </div>
        </div>
      )}

      {/* Scrubbable Progress Line at bottom */}
      <div
        className="w-full h-1.5 bg-white/20 hover:h-2.5 transition-all cursor-pointer pointer-events-auto relative group"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = clickX / rect.width;
          onSeek(ratio * totalDuration);
        }}
      >
        <div
          className="h-full bg-red-500 rounded-r relative transition-all"
          style={{ width: `${(currentTime / totalDuration) * 100}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  );
};
