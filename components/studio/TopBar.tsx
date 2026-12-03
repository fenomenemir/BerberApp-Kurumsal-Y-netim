import React, { useState } from 'react';
import {
  Smartphone,
  Monitor,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Wand2,
  Film,
  ChevronDown,
  Scissors,
  Car,
  Flame,
  Coffee,
  Check
} from 'lucide-react';
import { EpisodeConfig } from '../../types/animation';

interface TopBarProps {
  phoneBezel: boolean;
  onToggleBezel: () => void;
  onRestart: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  currentSceneName: string;
  onOpenExportModal: () => void;
  onOpenGeneratorModal: () => void;
  activeEpisode: EpisodeConfig;
  allEpisodes: EpisodeConfig[];
  onSelectEpisode: (ep: EpisodeConfig) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  phoneBezel,
  onToggleBezel,
  onRestart,
  isMuted,
  onToggleMute,
  currentSceneName,
  onOpenExportModal,
  onOpenGeneratorModal,
  activeEpisode,
  allEpisodes,
  onSelectEpisode,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getEpisodeIcon = (id: string) => {
    switch (id) {
      case 'eline_saglik':
        return <Scissors className="w-3.5 h-3.5 text-amber-400" />;
      case 'gece_mesaji':
        return <Car className="w-3.5 h-3.5 text-blue-400" />;
      case 'mum_meselesi':
        return <Flame className="w-3.5 h-3.5 text-rose-400" />;
      case 'ne_yicez':
        return <Coffee className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <Film className="w-3.5 h-3.5 text-purple-400" />;
    }
  };

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-stone-800 bg-stone-950/90 backdrop-blur-md sticky top-0 z-50">
      {/* Zone 1: Wordmark & Episode Quick Selector */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-black tracking-tight text-white">
            @cakalzekai
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase hidden sm:inline-block">
            9:16 Stüdyo
          </span>
        </div>

        {/* Episode Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 text-xs font-bold text-white transition-all shadow-inner"
          >
            {getEpisodeIcon(activeEpisode.id)}
            <span className="max-w-[140px] sm:max-w-[190px] truncate">{activeEpisode.title}</span>
            <span className="text-[10px] font-mono text-amber-400">
              {activeEpisode.duration.toFixed(0)}s
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
          </button>

          {isDropdownOpen && (
            <div className="absolute left-0 top-full mt-2 w-72 bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl overflow-hidden z-50 p-1.5 animate-fadeIn">
              <div className="px-2.5 py-1.5 text-[10px] font-bold text-stone-400 uppercase tracking-wider border-b border-stone-800/80 mb-1 flex items-center justify-between">
                <span>Referans & Hazır Bölümler</span>
                <span className="text-amber-400">{allEpisodes.length} Adet</span>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-1 custom-scrollbar">
                {allEpisodes.map((ep) => {
                  const isCurrent = ep.id === activeEpisode.id;
                  return (
                    <button
                      key={ep.id}
                      onClick={() => {
                        onSelectEpisode(ep);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                        isCurrent
                          ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                          : 'hover:bg-stone-800/60 text-stone-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        {getEpisodeIcon(ep.id)}
                        <span className="truncate">{ep.title}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        <span className="text-[10px] font-mono text-stone-400">{ep.duration}s</span>
                        {isCurrent && <Check className="w-3.5 h-3.5 text-amber-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1.5 border-t border-stone-800/80 mt-1">
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    onOpenGeneratorModal();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Yapay Zekayla Yeni Bölüm Üret</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Zone 2: Navigation / Active Scene Status */}
      <div className="hidden xl:flex items-center gap-2 text-xs text-stone-400 font-medium">
        <span>Aktif Sahne:</span>
        <span className="text-amber-400 font-bold bg-stone-900 px-2.5 py-1 rounded-md border border-stone-800 max-w-[220px] truncate">
          {currentSceneName}
        </span>
        <span aria-hidden="true" className="text-stone-700">·</span>
        <span>{activeEpisode.duration.toFixed(1)}s 2D Animasyon</span>
        <span aria-hidden="true" className="text-stone-700">·</span>
        <span>Türkçe Dublaj & Lip-Sync</span>
      </div>

      {/* Zone 3: Primary Actions */}
      <div className="flex items-center gap-2">
        {/* AI New Episode Generator Button */}
        <button
          onClick={onOpenGeneratorModal}
          className="px-3 py-1.5 text-xs font-black rounded-lg bg-stone-900 border border-amber-500/40 hover:border-amber-400 text-amber-400 hover:text-amber-300 flex items-center gap-1.5 shadow-md transition-all active:scale-95"
          title="Referans Video Standartlarında Yeni Bölüm Üret (AI)"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Yeni Bölüm Üret</span>
          <span className="text-[10px] px-1 py-0.2 rounded bg-amber-500/20 font-bold">AI</span>
        </button>

        {/* Render & Export Video Button */}
        <button
          onClick={onOpenExportModal}
          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center gap-1.5 shadow-md transition-transform active:scale-95"
          title="9:16 Video Olarak İndir / Render Al"
        >
          <Sparkles className="w-3.5 h-3.5 fill-stone-950" />
          <span className="hidden md:inline">Videoyu İndir (9:16)</span>
          <span className="md:hidden">İndir</span>
        </button>

        {/* Phone Bezel toggle */}
        <button
          onClick={onToggleBezel}
          className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-900 border border-stone-800 hover:border-stone-700 text-stone-300 flex items-center gap-1.5 transition-colors"
          title={phoneBezel ? 'Telefon Çerçevesini Gizle' : 'Telefon Çerçevesini Göster'}
        >
          {phoneBezel ? <Smartphone className="w-3.5 h-3.5 text-amber-400" /> : <Monitor className="w-3.5 h-3.5 text-stone-400" />}
          <span className="hidden lg:inline">{phoneBezel ? 'Telefon' : 'Düz Ekran'}</span>
        </button>

        {/* Restart from beginning */}
        <button
          onClick={onRestart}
          className="p-2 sm:px-2.5 sm:py-1.5 text-xs font-semibold rounded-lg bg-stone-900 border border-stone-800 hover:border-stone-700 text-stone-300 flex items-center gap-1.5 transition-colors"
          title="Baştan Oynat"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Baştan</span>
        </button>

        {/* Mute Toggle */}
        <button
          onClick={onToggleMute}
          className={`p-2 sm:px-2.5 sm:py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-colors ${
            isMuted
              ? 'bg-red-500/10 border-red-500/30 text-red-400'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
          }`}
          title={isMuted ? 'Sesi Aç' : 'Sesi Kapat'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span className="hidden lg:inline">{isMuted ? 'Sessiz' : 'Ses'}</span>
        </button>
      </div>
    </header>
  );
};
