import React from 'react';
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Repeat, Film } from 'lucide-react';
import { SCENES as DEFAULT_SCENES, TOTAL_DURATION as DEFAULT_DURATION } from '../../services/scriptData';
import { SceneConfig } from '../../types/animation';

interface PlaybackBarProps {
  currentTime: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  playbackSpeed: number;
  onChangeSpeed: (speed: number) => void;
  isLooping: boolean;
  onToggleLoop: () => void;
  onOpenExportModal?: () => void;
  scenes?: SceneConfig[];
  totalDuration?: number;
}

export const PlaybackBar: React.FC<PlaybackBarProps> = ({
  currentTime,
  isPlaying,
  onTogglePlay,
  onSeek,
  playbackSpeed,
  onChangeSpeed,
  isLooping,
  onToggleLoop,
  onOpenExportModal,
  scenes = DEFAULT_SCENES,
  totalDuration = DEFAULT_DURATION,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`;
  };

  const handleStep = (delta: number) => {
    onSeek(Math.max(0, Math.min(totalDuration, currentTime + delta)));
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 shadow-xl space-y-3">
      {/* Timeline Scrubber with Scene Markers */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
          <span className="text-amber-400 font-bold">{formatTime(currentTime)}</span>
          <span className="text-stone-500">/ {formatTime(totalDuration)}</span>
        </div>

        {/* Custom Progress Bar with Scene Markers */}
        <div className="relative w-full h-3 bg-stone-950 rounded-full cursor-pointer flex items-center group overflow-hidden border border-stone-800"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            onSeek(ratio * totalDuration);
          }}
        >
          {/* Progress fill */}
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-l-full relative transition-all"
            style={{ width: `${(currentTime / totalDuration) * 100}%` }}
          />

          {/* Scene Dividers */}
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className="absolute top-0 bottom-0 w-0.5 bg-stone-700/80 pointer-events-none"
              style={{ left: `${(scene.start / totalDuration) * 100}%` }}
              title={scene.title}
            />
          ))}
        </div>

        {/* Scene Labels below scrubber */}
        <div className="flex justify-between text-[10px] text-stone-500 px-1 pt-0.5">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => onSeek(scene.start)}
              className="hover:text-amber-400 transition-colors font-semibold"
            >
              {idx + 1}. {scene.title.split('—')[1]?.trim() || scene.title}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-stone-800/80">
        {/* Play/Pause & Step Controls */}
        <div className="flex items-center gap-2">
          {/* Step Back 0.5s */}
          <button
            onClick={() => handleStep(-0.5)}
            className="p-2 rounded-lg bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-white transition-colors"
            title="0.5 sn Geri"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Main Play/Pause Button */}
          <button
            onClick={onTogglePlay}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center gap-2 transition-all shadow-md active:scale-95"
            title="Oynat / Duraklat (Boşluk Tuşu)"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-stone-950" />
                <span className="text-xs">DURAKLAT</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-stone-950" />
                <span className="text-xs">OYNAT</span>
              </>
            )}
          </button>

          {/* Step Forward 0.5s */}
          <button
            onClick={() => handleStep(0.5)}
            className="p-2 rounded-lg bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-white transition-colors"
            title="0.5 sn İleri"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Speed & Loop Controls */}
        <div className="flex items-center gap-3">
          {/* Speed Selector */}
          <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-lg border border-stone-800 text-[11px] font-bold">
            {[0.5, 1.0, 1.25, 1.5].map((speed) => (
              <button
                key={speed}
                onClick={() => onChangeSpeed(speed)}
                className={`px-2 py-1 rounded transition-colors ${
                  playbackSpeed === speed
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          {/* Loop Toggle */}
          <button
            onClick={onToggleLoop}
            className={`p-2 rounded-lg border flex items-center gap-1.5 text-xs transition-colors ${
              isLooping
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 font-bold'
                : 'bg-stone-950 border-stone-800 text-stone-500 hover:text-stone-300'
            }`}
            title={isLooping ? 'Döngü Açık' : 'Döngü Kapalı'}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span className="text-[11px] hidden sm:inline">Döngü</span>
          </button>

          {/* Video Render Action */}
          {onOpenExportModal && (
            <button
              onClick={onOpenExportModal}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow transition-transform active:scale-95"
              title="Videoya Dönüştür & İndir"
            >
              <Film className="w-3.5 h-3.5 fill-stone-950" />
              <span>Videoyu İndir</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
