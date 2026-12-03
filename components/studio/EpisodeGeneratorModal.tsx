import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Film,
  Play,
  Layers,
  Wand2,
  Check,
  Heart,
  MessageCircle,
  Car,
  Flame,
  Coffee,
  ShoppingBag,
  Scissors
} from 'lucide-react';
import { EpisodeConfig, GenerationPromptOptions } from '../../types/animation';
import { EPISODES } from '../../services/scriptData';
import { generateNewEpisode } from '../../services/geminiService';

interface EpisodeGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeEpisodeId: string;
  onSelectEpisode: (episode: EpisodeConfig) => void;
  onAddNewEpisode: (episode: EpisodeConfig) => void;
  allEpisodes?: EpisodeConfig[];
}

export const EpisodeGeneratorModal: React.FC<EpisodeGeneratorModalProps> = ({
  isOpen,
  onClose,
  activeEpisodeId,
  onSelectEpisode,
  onAddNewEpisode,
  allEpisodes = EPISODES,
}) => {
  const [activeTab, setActiveTab] = useState<'library' | 'generate'>('library');
  const [topic, setTopic] = useState('');
  const [characters, setCharacters] = useState<'zekai_and_kiz' | 'zekai_and_berber' | 'zekai_and_friend'>('zekai_and_kiz');
  const [durationSeconds, setDurationSeconds] = useState<10 | 15 | 18>(10);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const quickIdeas = [
    { title: 'Klima Kavgası (18°C vs 26°C)', desc: 'Zekai yanıyor, kız yorganın altında donuyor ❄️' },
    { title: 'Pazar Sabahı: Serpme Kahvaltı vs Derbi Maçı', desc: 'Kahvaltıya gitmek istemeyen Zekai’nin çabası ⚽' },
    { title: 'Navigasyon Kavgası (“Dön” Deyince İnatlaşma)', desc: 'Yolu bildiğini iddia eden erkek sendromu 🗺️' },
    { title: 'Hangi Elbiseyi Giyeyim? (İkisi de Siyah)', desc: 'Yanlış cevap verirse hayatı tehlikeye giren Zekai 👗' },
    { title: 'Pazartesi Diyete Başlama Krizi', desc: 'Akşam tatlı krizi gelince bahaneler 🍰' },
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    try {
      const newEp = await generateNewEpisode({
        topic: topic.trim(),
        characters,
        vibe: 'relatable_couple',
        durationSeconds,
      });

      onAddNewEpisode(newEp);
      onSelectEpisode(newEp);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getEpisodeIcon = (id: string) => {
    switch (id) {
      case 'eline_saglik':
        return <Scissors className="w-5 h-5 text-amber-400" />;
      case 'gece_mesaji':
        return <Car className="w-5 h-5 text-blue-400" />;
      case 'mum_meselesi':
        return <Flame className="w-5 h-5 text-rose-400" />;
      case 'ne_yicez':
        return <Coffee className="w-5 h-5 text-emerald-400" />;
      default:
        return <Film className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn select-none">
      <div
        className="w-full max-w-4xl bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col my-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-800 bg-stone-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                @cakalzekai Reels Bölüm & Senaryo Stüdyosu
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  9:16 Dikey Format
                </span>
              </h2>
              <p className="text-[11px] text-stone-400">
                Referans videolardaki kalite, split-screen kurgu ve Türk mizahı standartlarıyla yeni bölümler üretin.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="px-6 pt-4 bg-stone-950 flex gap-2 border-b border-stone-800">
          <button
            onClick={() => setActiveTab('library')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors flex items-center gap-2 border-b-2 ${
              activeTab === 'library'
                ? 'bg-stone-900 text-amber-400 border-amber-500'
                : 'text-stone-400 hover:text-white border-transparent'
            }`}
          >
            <Film className="w-4 h-4" />
            Hazır Referans Bölümler ({EPISODES.length})
          </button>

          <button
            onClick={() => setActiveTab('generate')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors flex items-center gap-2 border-b-2 ${
              activeTab === 'generate'
                ? 'bg-stone-900 text-amber-400 border-amber-500'
                : 'text-stone-400 hover:text-white border-transparent'
            }`}
          >
            <Wand2 className="w-4 h-4 text-amber-400" />
            Yapay Zekayla Yeni Bölüm Üret (AI)
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          {activeTab === 'library' ? (
            /* TAB 1: EPISODE LIBRARY */
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allEpisodes.map((ep) => {
                  const isCurrent = ep.id === activeEpisodeId;
                  return (
                    <div
                      key={ep.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        isCurrent
                          ? 'bg-amber-500/10 border-amber-500 shadow-md ring-1 ring-amber-500/30'
                          : 'bg-stone-950/70 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="p-2 rounded-xl bg-stone-900 border border-stone-800">
                              {getEpisodeIcon(ep.id)}
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-amber-400 block uppercase tracking-wide">
                                {ep.category}
                              </span>
                              <h3 className="text-sm font-black text-white">{ep.title}</h3>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300">
                            {ep.duration.toFixed(1)}s
                          </span>
                        </div>

                        {/* Hook pill */}
                        <div className="p-2 bg-stone-900/80 rounded-xl border border-stone-800/80 mb-2">
                          <span className="text-[10px] font-bold text-stone-400 block">Kanca Başlık:</span>
                          <p className="text-[11px] text-amber-300 font-semibold italic">“{ep.hookText}”</p>
                        </div>

                        <p className="text-xs text-stone-300 leading-relaxed mb-3 line-clamp-2">
                          {ep.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-stone-800/60">
                        <span className="text-[10px] text-stone-500 font-bold">
                          {ep.scenes.length} Sahne · {ep.creatorHandle}
                        </span>

                        {isCurrent ? (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            Şu An Oynatılıyor
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              onSelectEpisode(ep);
                              onClose();
                            }}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow"
                          >
                            <Play className="w-3.5 h-3.5 fill-stone-950" />
                            Bölümü Oynat
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* TAB 2: AI EPISODE GENERATOR */
            <form onSubmit={handleGenerate} className="space-y-6 max-w-2xl mx-auto">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white block">
                  1. Bölüm Konusu veya Günlük Hayat Çatışması:
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Örn: Klima kavgası, Pazar kahvaltısı vs Maç, Ne yiyeceğiz krizi..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 shadow-inner"
                  required
                />
              </div>

              {/* Quick Idea Chips */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-stone-400 block">
                  💡 Hızlı Konu Önerileri (Tıkla Seç):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickIdeas.map((idea, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTopic(idea.title)}
                      className="px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800 hover:border-amber-500/60 text-stone-300 text-[11px] font-medium transition-colors"
                    >
                      {idea.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Characters & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white block">2. Ana Karakterler:</label>
                  <select
                    value={characters}
                    onChange={(e: any) => setCharacters(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="zekai_and_kiz">Zekai & Kız Arkadaşı (Çift Mizahı)</option>
                    <option value="zekai_and_berber">Zekai & Berber Selim (Erkek Bakımı)</option>
                    <option value="zekai_and_friend">Zekai & Kankası (Dostluk & Oyun)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white block">3. Video Süresi (Reels):</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[10, 15, 18].map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setDurationSeconds(sec as any)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                          durationSeconds === sec
                            ? 'bg-amber-500 text-stone-950 border-amber-400'
                            : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
                        }`}
                      >
                        {sec} Saniye
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isGenerating || !topic.trim()}
                className="w-full py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-98 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin" />
                    <span>YAPAY ZEKA SENARYOYU YAZIYOR VE SAHNEYİ KURUYOR...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span>BU BÖLÜMÜ @cakalzekai TARZINDA ÜRET VE OYNAT</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
