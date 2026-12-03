import React, { useState } from 'react';
import { soundEngine } from '../../services/soundEngine';
import { CharacterZekai } from '../animation/CharacterZekai';
import { CharacterBerber } from '../animation/CharacterBerber';
import { CharacterKiz } from '../animation/CharacterKiz';
import { ZekaiEmotion, BerberPose, Viseme, EpisodeConfig } from '../../types/animation';
import {
  Scissors,
  Sparkles,
  Zap,
  Volume2,
  CheckCircle2,
  Smile,
  FileText,
  Layers,
  Sun,
  Flame,
  Clock,
  Play,
  Film,
  Download,
  Camera,
  Wand2,
  Car,
  MessageCircle,
  Coffee,
  Check,
  Sliders,
  Tv,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface DirectorPanelProps {
  currentTime: number;
  onSeek: (time: number) => void;
  onPlayScene: (startTime: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenExportModal: () => void;
  onOpenGeneratorModal: () => void;
  activeEpisode: EpisodeConfig;
  allEpisodes: EpisodeConfig[];
  onSelectEpisode: (ep: EpisodeConfig) => void;
}

export const DirectorPanel: React.FC<DirectorPanelProps> = ({
  currentTime,
  onSeek,
  onPlayScene,
  isMuted,
  onToggleMute,
  onOpenExportModal,
  onOpenGeneratorModal,
  activeEpisode,
  allEpisodes,
  onSelectEpisode,
}) => {
  const [activeTab, setActiveTab] = useState<'references' | 'script' | 'expressions' | 'soundboard' | 'rules' | 'export'>('references');

  // Interactive sandbox states
  const [previewEmotion, setPreviewEmotion] = useState<ZekaiEmotion>('worried');
  const [previewViseme, setPreviewViseme] = useState<Viseme>('open_a');
  const [previewHair, setPreviewHair] = useState<'full' | 'shaved' | 'beanie'>('full');
  const [previewBerberPose, setPreviewBerberPose] = useState<BerberPose>('cutting');

  // Reference tuning options
  const [humorIntensity, setHumorIntensity] = useState<'relatable' | 'absurd' | 'chaos'>('absurd');
  const [splitScreenPreset, setSplitScreenPreset] = useState<'split' | 'alternating' | 'linear'>('split');
  const [dialoguePace, setDialoguePace] = useState<'fast' | 'normal'>('fast');

  // Trigger manual speech line
  const handlePlayVoiceLine = (character: 'Zekai' | 'Berber' | 'Kiz' | 'DisSes', text: string) => {
    soundEngine.speakLine(character, text);
  };

  const getEpisodeIcon = (id: string) => {
    switch (id) {
      case 'eline_saglik':
        return <Scissors className="w-4 h-4 text-amber-400" />;
      case 'gece_mesaji':
        return <Car className="w-4 h-4 text-blue-400" />;
      case 'mum_meselesi':
        return <Flame className="w-4 h-4 text-rose-400" />;
      case 'ne_yicez':
        return <Coffee className="w-4 h-4 text-emerald-400" />;
      default:
        return <Film className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col h-full overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex items-center gap-1 p-1 bg-stone-950 border border-stone-800 rounded-xl mb-4 shrink-0 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveTab('references')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'references'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Referans Video & Ayarlar</span>
        </button>

        <button
          onClick={() => setActiveTab('script')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'script'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Sahneler & Diyalog</span>
        </button>

        <button
          onClick={() => setActiveTab('expressions')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'expressions'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Smile className="w-3.5 h-3.5" />
          <span>Mimik & Karakter Lab</span>
        </button>

        <button
          onClick={() => setActiveTab('soundboard')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'soundboard'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Ses & Dublaj</span>
        </button>

        <button
          onClick={() => setActiveTab('rules')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'rules'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Kalite Standartları</span>
        </button>

        <button
          onClick={() => setActiveTab('export')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'export'
              ? 'bg-amber-500 text-stone-950 shadow-sm'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Film className="w-3.5 h-3.5" />
          <span>Video İndir (9:16)</span>
        </button>
      </div>

      {/* Tab 0: REFERANS VİDEO ÇÖZÜMLEMESİ & YENİ BÖLÜM AYARLARI */}
      {activeTab === 'references' && (
        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
          {/* Main Quick Action Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-stone-950 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-black text-white">
                  Referans Videoların Mizah & Kalite Motoru
                </h3>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                Yüklenen videolardaki Türk gençliği & çift dinamiği, bölünmüş ekran kurgusu ve 10-15 saniyelik vurucu mizah kuralları sisteme entegre edildi.
              </p>
            </div>

            <button
              onClick={onOpenGeneratorModal}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs flex items-center gap-2 shrink-0 shadow-lg transition-transform active:scale-95"
            >
              <Wand2 className="w-4 h-4" />
              <span>YENİ BÖLÜM ÜRET (AI)</span>
            </button>
          </div>

          {/* Reference Video Cards (Interactive Switcher) */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-white flex items-center justify-between">
              <span>📹 Çözümlenen Referans Videolar (Seç & Oynat):</span>
              <span className="text-[10px] text-amber-400 font-mono">Tıkla ve İzle</span>
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {allEpisodes.slice(0, 4).map((ep) => {
                const isSelected = ep.id === activeEpisode.id;
                return (
                  <div
                    key={ep.id}
                    onClick={() => onSelectEpisode(ep)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 shadow-md ring-1 ring-amber-500/30'
                        : 'bg-stone-950/70 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        {getEpisodeIcon(ep.id)}
                        <h4 className="text-xs font-bold text-white truncate max-w-[170px]">
                          {ep.title}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-900 text-amber-400 border border-stone-800">
                        {ep.duration}s
                      </span>
                    </div>

                    <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed mb-2">
                      {ep.description}
                    </p>

                    <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-stone-800/80">
                      <span className="text-amber-400/90 font-semibold italic truncate max-w-[190px]">
                        “{ep.hookText}”
                      </span>
                      {isSelected ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                          <Check className="w-3 h-3" />
                          Aktif
                        </span>
                      ) : (
                        <span className="text-stone-500 hover:text-white font-medium flex items-center gap-0.5">
                          Oynat <ChevronRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6 Master Mizah Kuralları & Kalite Ayarları */}
          <div className="p-4 bg-stone-950 border border-stone-800 rounded-2xl space-y-3">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Referans Videolardan Çıkarılan 4 Temel Mizah Kuralı
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-amber-400 font-bold block text-[11px] mb-0.5">
                  1. Kanca Başlık (Hook Soru)
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Videonun ilk 0.5 saniyesinde Reels üstünde beyaz zeminli soru/özdeşleşme kutusu belirir (“Kocamı evde duran mumu niye yaktın diye arıyorumdur”).
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-amber-400 font-bold block text-[11px] mb-0.5">
                  2. Yüksek Zıtlık & Split-Screen
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Solda sakin kahve içen kız vs Sağda motorda kornalar arasında can havliyle bağıran Zekai. İki zıt dünyanın aynı anda çatışması.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-amber-400 font-bold block text-[11px] mb-0.5">
                  3. Türk Çifti & Gençliği Refleksleri
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Gece 02:00'de Sahibinden'de gri Golf arama, “arama tamam konuşamıyorsun” tripleri, berberin “gençleştin valla” deyip kafayı sıfırlaması.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-amber-400 font-bold block text-[11px] mb-0.5">
                  4. İkonik Outro (@cakalzekai)
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Dönen renkli gökkuşağı ışınları, zıplayan gülen emojiler, komik kapanış jingle'ı ve “Böyle olanlar var mı? 😂” sorusu.
                </p>
              </div>
            </div>

            {/* Custom Tuning Controls */}
            <div className="pt-2 border-t border-stone-800/80 space-y-3">
              <span className="text-[11px] font-bold text-stone-300 block">
                ⚙️ Yeni Senaryo Üretim Tercihleri:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div>
                  <span className="text-stone-400 block mb-1">Mizah Seviyesi:</span>
                  <div className="grid grid-cols-3 gap-1">
                    {[
                      { id: 'relatable', label: 'Tatlı' },
                      { id: 'absurd', label: 'Absürt' },
                      { id: 'chaos', label: 'Kaos' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setHumorIntensity(m.id as any)}
                        className={`py-1.5 rounded-lg font-bold border transition-colors ${
                          humorIntensity === m.id
                            ? 'bg-amber-500 text-stone-950 border-amber-400'
                            : 'bg-stone-900 text-stone-400 border-stone-800'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-stone-400 block mb-1">Kurgu Düzeni:</span>
                  <div className="grid grid-cols-3 gap-1">
                    {[
                      { id: 'split', label: 'Bölünmüş' },
                      { id: 'alternating', label: 'Çapraz' },
                      { id: 'linear', label: 'Düz' },
                    ].map((k) => (
                      <button
                        key={k.id}
                        onClick={() => setSplitScreenPreset(k.id as any)}
                        className={`py-1.5 rounded-lg font-bold border transition-colors ${
                          splitScreenPreset === k.id
                            ? 'bg-amber-500 text-stone-950 border-amber-400'
                            : 'bg-stone-900 text-stone-400 border-stone-800'
                        }`}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-stone-400 block mb-1">Diyalog Temposu:</span>
                  <div className="grid grid-cols-2 gap-1">
                    {[
                      { id: 'fast', label: 'Hızlı (Reels)' },
                      { id: 'normal', label: 'Normal' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setDialoguePace(p.id as any)}
                        className={`py-1.5 rounded-lg font-bold border transition-colors ${
                          dialoguePace === p.id
                            ? 'bg-amber-500 text-stone-950 border-amber-400'
                            : 'bg-stone-900 text-stone-400 border-stone-800'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Senaryo & Sahne Yöneticisi */}
      {activeTab === 'script' && (
        <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
          {/* Episode Info Badge */}
          <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide">
                {activeEpisode.category}
              </span>
              <h3 className="text-xs font-black text-white">{activeEpisode.title}</h3>
              <p className="text-[11px] text-amber-300/90 italic">“{activeEpisode.hookText}”</p>
            </div>
            <span className="text-xs font-mono text-stone-400 font-bold bg-stone-900 px-2.5 py-1 rounded-lg border border-stone-800">
              {activeEpisode.duration.toFixed(1)}s
            </span>
          </div>

          {activeEpisode.scenes.map((scene, idx) => {
            const isActive = currentTime >= scene.start && currentTime <= scene.end;
            return (
              <div
                key={scene.id}
                className={`p-3.5 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-amber-500/10 border-amber-500/50 shadow-md ring-1 ring-amber-500/30'
                    : 'bg-stone-950/60 border-stone-800/80 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-stone-800 text-amber-400">
                      {idx + 1}. Sahne
                    </span>
                    <h3 className="text-xs font-bold text-white tracking-tight">{scene.title}</h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-stone-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-stone-500" />
                      {scene.start}s - {scene.end}s
                    </span>
                    <button
                      onClick={() => onPlayScene(scene.start)}
                      className="px-2 py-1 rounded bg-stone-800 hover:bg-amber-500 hover:text-stone-950 text-white text-[10px] font-bold flex items-center gap-1 transition-colors"
                      title="Bu sahneye atla ve oynat"
                    >
                      <Play className="w-2.5 h-2.5 fill-current" />
                      Atla
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-stone-300 leading-relaxed mb-2.5">
                  {scene.actionSummary}
                </p>

                {/* Dialogues */}
                {scene.dialogues.length > 0 && (
                  <div className="space-y-1.5 bg-stone-900/80 p-2.5 rounded-lg border border-stone-800">
                    {scene.dialogues.map((dlg) => {
                      const isLineActive = currentTime >= dlg.startTime && currentTime <= dlg.endTime;
                      return (
                        <div
                          key={dlg.id}
                          className={`text-xs flex items-start gap-2 p-1 rounded transition-colors ${
                            isLineActive ? 'bg-amber-500/20 text-amber-200' : 'text-stone-400'
                          }`}
                        >
                          <span
                            className={`font-black text-[10px] px-1.5 py-0.5 rounded shrink-0 uppercase ${
                              dlg.character === 'Zekai'
                                ? 'bg-blue-600/30 text-blue-400'
                                : dlg.character === 'Kiz'
                                ? 'bg-pink-600/30 text-pink-400'
                                : 'bg-amber-600/30 text-amber-400'
                            }`}
                          >
                            {dlg.character}
                          </span>
                          <span className="italic leading-snug">“{dlg.text}”</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Karakter & Mimik Laboratuvarı */}
      {activeTab === 'expressions' && (
        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Zekai Sandbox Card */}
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 flex flex-col items-center">
              <h4 className="text-xs font-bold text-white mb-2 self-start flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Zekai (Dinamik Mimikler)
              </h4>

              <div className="w-36 h-40 bg-stone-900 border border-stone-800 rounded-lg flex items-center justify-center overflow-hidden mb-3">
                <CharacterZekai
                  emotion={previewEmotion}
                  viseme={previewViseme}
                  hairState={previewHair}
                  pupilScale={previewEmotion === 'shocked' ? 0.35 : 0.85}
                  eyebrowsOffset={previewEmotion === 'shocked' ? -10 : 0}
                  isTwitching={previewEmotion === 'forced_smile'}
                  sweatDrop={previewEmotion !== 'neutral'}
                  scale={0.9}
                />
              </div>

              {/* Emotion Selector */}
              <div className="w-full space-y-2">
                <span className="text-[10px] font-bold text-stone-400 block">Duygu / Mimik Seç:</span>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <button
                    onClick={() => {
                      setPreviewEmotion('worried');
                      setPreviewHair('full');
                      setPreviewViseme('nervous_wobble');
                    }}
                    className={`px-2 py-1 rounded font-medium border text-left truncate ${
                      previewEmotion === 'worried'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    1. Endişeli (S1)
                  </button>
                  <button
                    onClick={() => {
                      setPreviewEmotion('shocked');
                      setPreviewHair('shaved');
                      setPreviewViseme('shock_open');
                      soundEngine.playShockSting();
                    }}
                    className={`px-2 py-1 rounded font-medium border text-left truncate ${
                      previewEmotion === 'shocked'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    2. Şok (S2)
                  </button>
                  <button
                    onClick={() => {
                      setPreviewEmotion('forced_smile');
                      setPreviewHair('shaved');
                      setPreviewViseme('forced_smile');
                      soundEngine.playTwitchTick();
                    }}
                    className={`px-2 py-1 rounded font-medium border text-left truncate ${
                      previewEmotion === 'forced_smile'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    3. Zoraki Gülüş (S3)
                  </button>
                  <button
                    onClick={() => {
                      setPreviewEmotion('defeated_beanie');
                      setPreviewHair('beanie');
                      setPreviewViseme('small_u');
                    }}
                    className={`px-2 py-1 rounded font-medium border text-left truncate ${
                      previewEmotion === 'defeated_beanie'
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    4. Yün Bere (S4)
                  </button>
                </div>
              </div>
            </div>

            {/* Kız Arkadaşı Sandbox Card */}
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 flex flex-col items-center">
              <h4 className="text-xs font-bold text-white mb-2 self-start flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                Kız Arkadaşı (Romantik vs Trip)
              </h4>

              <div className="w-36 h-40 bg-stone-900 border border-stone-800 rounded-lg flex items-center justify-center overflow-hidden mb-3">
                <CharacterKiz
                  emotion={previewEmotion === 'shocked' ? 'angry_steaming' : 'drinking_coffee'}
                  viseme={previewViseme}
                  isAngry={previewEmotion === 'shocked'}
                  scale={0.85}
                />
              </div>

              {/* Kiz Pose Selector */}
              <div className="w-full space-y-2">
                <span className="text-[10px] font-bold text-stone-400 block">Kız Tepkisi:</span>
                <div className="space-y-1.5 text-[10px]">
                  <button
                    onClick={() => {
                      setPreviewEmotion('neutral');
                      setPreviewViseme('open_e');
                    }}
                    className={`w-full px-2 py-1.5 rounded font-medium border text-left flex items-center justify-between ${
                      previewEmotion === 'neutral'
                        ? 'bg-pink-500 text-stone-950 border-pink-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    <span>☕ Kahve İçen Sakin Kız</span>
                    <span className="text-[9px] opacity-75">Salonda</span>
                  </button>

                  <button
                    onClick={() => {
                      setPreviewEmotion('shocked');
                      soundEngine.playSteamPuff();
                    }}
                    className={`w-full px-2 py-1.5 rounded font-medium border text-left flex items-center justify-between ${
                      previewEmotion === 'shocked'
                        ? 'bg-pink-500 text-stone-950 border-pink-400 font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800'
                    }`}
                  >
                    <span>😤 Anime Buharlı Trip (“Arama tamam”)</span>
                    <span className="text-[9px] opacity-75">Trip Modu</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Ses Efektleri & Dublaj Masası */}
      {activeTab === 'soundboard' && (
        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
          {/* Procedural Soundboard */}
          <div>
            <span className="text-xs font-bold text-white mb-2 block flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Prosedürel Ses Efektleri (Web Audio API)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => soundEngine.playCarHorn()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <Car className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">Trafik Kornası</span>
                <span className="text-[9px] text-stone-500">“DÜÜÜT BİİİP!”</span>
              </button>

              <button
                onClick={() => soundEngine.playMotorcycleRev()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <Zap className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">Motor Gazı</span>
                <span className="text-[9px] text-stone-500">“Vınnnnn!”</span>
              </button>

              <button
                onClick={() => soundEngine.playSteamPuff()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <Flame className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">Anime Buharı</span>
                <span className="text-[9px] text-stone-500">“Hssss / Trip”</span>
              </button>

              <button
                onClick={() => soundEngine.playWhatsappChime()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">WhatsApp Ping</span>
                <span className="text-[9px] text-stone-500">Gece Mesajı</span>
              </button>

              <button
                onClick={() => soundEngine.playOutroJingle()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <Sparkles className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">Outro Jingle</span>
                <span className="text-[9px] text-stone-500">Gökkuşağı Kapanışı</span>
              </button>

              <button
                onClick={() => soundEngine.playScissorSnip()}
                className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 flex flex-col items-center gap-1.5 group transition-colors"
              >
                <Scissors className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-stone-200">Makas Sesi</span>
                <span className="text-[9px] text-stone-500">Berber Kesimi</span>
              </button>
            </div>
          </div>

          {/* Dialogue Voice Cues for Current Episode */}
          <div className="pt-2">
            <span className="text-xs font-bold text-white mb-2 block flex items-center justify-between">
              <span>🗣️ “{activeEpisode.title}” Repliklerini Manuel Oynat:</span>
              <span className="text-[10px] text-stone-400 font-mono">Türkçe Seslendirme</span>
            </span>
            <div className="space-y-2">
              {activeEpisode.scenes.flatMap((s) => s.dialogues).map((dlg) => (
                <button
                  key={dlg.id}
                  onClick={() => handlePlayVoiceLine(dlg.character, dlg.text)}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500 text-left flex items-center justify-between text-xs transition-colors"
                >
                  <div className="truncate mr-2">
                    <span
                      className={`text-[10px] font-black uppercase mr-2 ${
                        dlg.character === 'Zekai'
                          ? 'text-blue-400'
                          : dlg.character === 'Kiz'
                          ? 'text-pink-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {dlg.character}:
                    </span>
                    <span className="text-stone-300">“{dlg.text}”</span>
                  </div>
                  <Play className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Animasyon Master Kuralları Doğrulama */}
      {activeTab === 'rules' && (
        <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar pr-1 text-xs">
          {[
            {
              title: 'Format & Süre',
              desc: '9:16 dikey Reels/TikTok formatı, 9-18 saniye vurucu tempo ve yüksek izlenme tutma oranı.',
              status: 'Uygulandı',
            },
            {
              title: 'Stil & Çizgi',
              desc: 'Temiz, sade ve profesyonel 2D animasyon, net siyah kontürler, düz/flat renkler ve minimal cel shading.',
              status: 'Uygulandı',
            },
            {
              title: 'Yüksek Zıtlık / Split-Screen',
              desc: 'Solda sakin ev/yatak odası, sağda kornalar dumanlar içinde Zekai. İki durum arasındaki absürt tezattı.',
              status: 'Uygulandı',
            },
            {
              title: 'Mimik & Anime Efektleri',
              desc: 'Blink, göz bebeği küçülmesi, göz seğirmesi ve kafadan çıkan duman/trip anime efektleri.',
              status: 'Uygulandı',
            },
            {
              title: 'Türkçe Lip-Sync & Dublaj',
              desc: 'Tüm diyaloglarda ağız hareketleri Türkçe konuşmayla senkronize (Web Speech API + Prosedürel).',
              status: 'Uygulandı',
            },
            {
              title: 'Ses Tasarımı',
              desc: 'Kornalar, motor gazı, anime buhar sesi, WhatsApp pingi, makas şıkırtısı ve outro komedi fanfare.',
              status: 'Uygulandı',
            },
            {
              title: 'İkonik Outro',
              desc: 'Gökkuşağı dönen ışınlar, gülen emojiler, @cakalzekai logosu ve “Böyle olanlar var mı? 😂” kapanış sorusu.',
              status: 'Uygulandı',
            },
          ].map((item, idx) => (
            <div key={idx} className="p-3 bg-stone-950 border border-stone-800 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-bold text-white text-xs">{item.title}</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {item.status}
                  </span>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Video Dışa Aktarma & İndirme Masası */}
      {activeTab === 'export' && (
        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
          <div className="p-4 bg-stone-950 border border-stone-800 rounded-2xl flex flex-col items-center text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Film className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-sm font-black text-white">
                “{activeEpisode.title}” Bölümünü 9:16 Videoya Dönüştür
              </h3>
              <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed mt-1">
                Tüm sahneler, ses efektleri (kornalar, makaslar, motor), Türkçe replikler ve dinamik altyazılar birleştirilerek tek tıkla indirilebilir MP4 / WebM video dosyasına çevrilir.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 w-full max-w-sm pt-1">
              <div className="bg-stone-900 p-2.5 rounded-xl border border-stone-800 text-left">
                <span className="text-[10px] text-stone-400 block font-semibold">Aktif Bölüm</span>
                <span className="text-xs font-bold text-amber-400 truncate block">{activeEpisode.title}</span>
              </div>
              <div className="bg-stone-900 p-2.5 rounded-xl border border-stone-800 text-left">
                <span className="text-[10px] text-stone-400 block font-semibold">Süre & Format</span>
                <span className="text-xs font-bold text-white">{activeEpisode.duration}s · 9:16</span>
              </div>
            </div>

            <button
              onClick={onOpenExportModal}
              className="w-full max-w-sm py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 mt-2"
            >
              <Download className="w-4 h-4" />
              BU BÖLÜMÜN RENDER'INI AL VE İNDİR
            </button>
          </div>

          {/* Quick Snapshot Action */}
          <div className="p-3.5 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <Camera className="w-4 h-4 text-amber-400" />
              <div>
                <span className="font-bold text-white block">Mevcut Kareyi Fotoğraf Olarak Al</span>
                <span className="text-[10px] text-stone-400">Şu anki zaman: {currentTime.toFixed(1)}s</span>
              </div>
            </div>
            <button
              onClick={onOpenExportModal}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-bold transition-colors"
            >
              Dışa Aktar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
