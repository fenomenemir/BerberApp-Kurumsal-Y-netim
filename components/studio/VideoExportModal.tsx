import React, { useState, useRef } from 'react';
import {
  X,
  Download,
  Film,
  Sparkles,
  CheckCircle2,
  Play,
  RotateCcw,
  Camera,
  Share2,
  Sliders,
  AlertCircle
} from 'lucide-react';
import { videoExporter, ExportProgress, ExportResult } from '../../services/videoExporter';
import { EpisodeConfig } from '../../types/animation';
import { DEFAULT_EPISODE } from '../../services/scriptData';

interface VideoExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTime: number;
  activeEpisode?: EpisodeConfig;
}

export const VideoExportModal: React.FC<VideoExportModalProps> = ({
  isOpen,
  onClose,
  currentTime,
  activeEpisode = DEFAULT_EPISODE,
}) => {
  const [resolution, setResolution] = useState<'720p' | '1080p'>('1080p');
  const [includeSubtitles, setIncludeSubtitles] = useState(true);
  const [watermark, setWatermark] = useState(true);

  const [isRendering, setIsRendering] = useState(false);
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [snapshotSuccess, setSnapshotSuccess] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  if (!isOpen) return null;

  const handleStartRender = async () => {
    setIsRendering(true);
    setErrorMsg(null);
    setExportResult(null);

    try {
      const result = await videoExporter.renderVideo(
        {
          resolution,
          includeSubtitles,
          watermark,
          activeEpisode,
        },
        (p) => {
          setProgress(p);
        }
      );
      setExportResult(result);
    } catch (err: any) {
      if (!err.message?.includes('iptal')) {
        setErrorMsg(err.message || 'Render sırasında bir hata oluştu');
      }
    } finally {
      setIsRendering(false);
    }
  };

  const handleCancelRender = () => {
    videoExporter.cancel();
    setIsRendering(false);
    setProgress(null);
  };

  const handleDownloadVideo = () => {
    if (!exportResult) return;
    const safeTitle = (activeEpisode.title || 'Reels-Video').replace(/[^a-zA-Z0-9_-]/g, '-');
    const filename = `${safeTitle}-9x16-Reels-${resolution}.${exportResult.format}`;
    videoExporter.downloadBlob(exportResult.blob, filename);
  };

  const handleCaptureSnapshot = () => {
    const dataUrl = videoExporter.captureSnapshot(currentTime, resolution, activeEpisode);
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    const safeTitle = (activeEpisode.title || 'Kare').replace(/[^a-zA-Z0-9_-]/g, '-');
    a.download = `${safeTitle}-Kare-${Math.round(currentTime)}s.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setSnapshotSuccess(true);
    setTimeout(() => setSnapshotSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn select-none">
      <div
        className="w-full max-w-4xl bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-stone-800 bg-stone-950 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white tracking-tight flex items-center gap-2">
                Reels Video Render & İndirme: {activeEpisode.title}
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-600/30 text-red-300 border border-red-500/40 uppercase">
                  9:16 Dikey
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-800 text-stone-300 border border-stone-700">
                  {activeEpisode.duration.toFixed(1)}s
                </span>
              </h2>
              <p className="text-[11px] text-stone-400">
                “{activeEpisode.title}” bölümünü ve seslerini 9:16 dikey video dosyası olarak dışa aktar.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (isRendering) handleCancelRender();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          {/* STATE 1: VIDEO COMPLETED & READY TO WATCH/DOWNLOAD */}
          {exportResult ? (
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
              {/* Native Video Player Preview (9:16) */}
              <div className="w-64 sm:w-72 shrink-0 aspect-[9/16] bg-black rounded-2xl overflow-hidden border-2 border-stone-800 shadow-2xl relative group">
                <video
                  ref={videoRef}
                  src={exportResult.videoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Video Info & Download Actions */}
              <div className="flex-1 space-y-5">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-black text-emerald-300">
                      Video Başarıyla Oluşturuldu! 🎬
                    </h3>
                    <p className="text-xs text-stone-300 leading-relaxed mt-0.5">
                      9:16 dikey formatta tüm ses efektleri, makas şıkırtıları ve Türkçe repliklerle hazır.
                    </p>
                  </div>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 font-semibold block">Çözünürlük</span>
                    <span className="text-xs font-bold text-white font-mono">
                      {exportResult.width} x {exportResult.height}
                    </span>
                  </div>
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 font-semibold block">Süre</span>
                    <span className="text-xs font-bold text-white font-mono">
                      {exportResult.duration.toFixed(1)} saniye
                    </span>
                  </div>
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 font-semibold block">Boyut</span>
                    <span className="text-xs font-bold text-white font-mono">
                      {(exportResult.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 font-semibold block">Format</span>
                    <span className="text-xs font-bold text-amber-400 font-mono uppercase">
                      {exportResult.format}
                    </span>
                  </div>
                </div>

                {/* Social Media Ready Checklist */}
                <div className="space-y-1.5 text-xs text-stone-300 bg-stone-950 p-3.5 rounded-xl border border-stone-800">
                  <div className="flex items-center gap-2 font-bold text-white mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Sosyal Medya Uyumluluğu:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      ✓ Instagram Reels
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      ✓ TikTok
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      ✓ YouTube Shorts
                    </span>
                  </div>
                </div>

                {/* Download Actions */}
                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={handleDownloadVideo}
                    className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98"
                  >
                    <Download className="w-4 h-4" />
                    VİDEOYU İNDİR ({exportResult.format.toUpperCase()})
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCaptureSnapshot}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5 text-amber-400" />
                      {snapshotSuccess ? 'Kare İndirildi!' : 'Kapak Fotorafı İndir (PNG)'}
                    </button>

                    <button
                      onClick={() => setExportResult(null)}
                      className="py-2.5 px-4 rounded-xl bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Yeniden Render
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : isRendering ? (
            /* STATE 2: LIVE RENDERING PROGRESS */
            <div className="py-12 px-4 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
              {/* Spinning reel reel icon */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin flex items-center justify-center">
                  <Film className="w-8 h-8 text-amber-400" />
                </div>
                <span className="absolute -bottom-2 -right-2 bg-amber-500 text-stone-950 font-black text-[10px] px-2 py-0.5 rounded-full shadow">
                  {progress ? `${progress.percent}%` : '0%'}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-black text-white">
                  Video Kare Kare İşleniyor...
                </h3>
                <p className="text-xs text-stone-400">
                  {progress?.currentSceneTitle || 'Sahneler taranıyor...'}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full space-y-1.5">
                <div className="w-full h-3 bg-stone-950 rounded-full overflow-hidden border border-stone-800 p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-150"
                    style={{ width: `${progress?.percent || 0}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-500 font-mono">
                  <span>
                    Kare: {progress?.currentFrame || 0} / {progress?.totalFrames || 540}
                  </span>
                  <span>{progress?.currentTime.toFixed(1) || 0}s / 18.0s</span>
                </div>
              </div>

              <button
                onClick={handleCancelRender}
                className="px-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-400 hover:text-red-400 hover:border-red-500/40 text-xs font-semibold transition-colors"
              >
                Render İşlemini İptal Et
              </button>
            </div>
          ) : (
            /* STATE 3: CONFIGURATION BEFORE RENDER */
            <div className="space-y-6 max-w-xl mx-auto py-2">
              {errorMsg && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Resolution Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white block">
                  1. Video Çözünürlüğü (9:16 Dikey):
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setResolution('1080p')}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      resolution === '1080p'
                        ? 'bg-amber-500/15 border-amber-500 text-white shadow-md'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-black text-sm text-white">1080 x 1920</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">
                        Full HD
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-400 block">
                      Instagram Reels & TikTok için en yüksek kalite.
                    </span>
                  </button>

                  <button
                    onClick={() => setResolution('720p')}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      resolution === '720p'
                        ? 'bg-amber-500/15 border-amber-500 text-white shadow-md'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-black text-sm text-white">720 x 1280</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-800 text-stone-300">
                        HD Hızlı
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-400 block">
                      Daha hızlı render ve daha küçük dosya boyutu.
                    </span>
                  </button>
                </div>
              </div>

              {/* Elements & Options */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-white block">
                  2. Video İçi Katmanlar:
                </label>
                <div className="space-y-2 bg-stone-950 p-4 rounded-xl border border-stone-800">
                  <label className="flex items-center gap-3 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={includeSubtitles}
                      onChange={(e) => setIncludeSubtitles(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 bg-stone-900 border-stone-700 focus:ring-0"
                    />
                    <div>
                      <span className="font-bold text-white block">
                        Gömülü Reels / TikTok Altyazıları
                      </span>
                      <span className="text-[11px] text-stone-400">
                        Sarı/beyaz vurgulu zıplayan karaoke altyazıları videoya kaydeder.
                      </span>
                    </div>
                  </label>

                  <div className="h-px bg-stone-800 my-1" />

                  <label className="flex items-center gap-3 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={watermark}
                      onChange={(e) => setWatermark(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 bg-stone-900 border-stone-700 focus:ring-0"
                    />
                    <div>
                      <span className="font-bold text-white block">
                        Reels Köşe Etiketi (@zekai_berberde)
                      </span>
                      <span className="text-[11px] text-stone-400">
                        Sosyal medya hissiyatını güçlendiren köşe künyesi.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Start Render Button */}
              <button
                onClick={handleStartRender}
                className="w-full py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm flex items-center justify-center gap-2.5 shadow-xl transition-transform active:scale-98"
              >
                <Film className="w-5 h-5 fill-stone-950" />
                VİDEOYU OLUŞTUR VE DIŞA AKTAR (RENDER AL)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
