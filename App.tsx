import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ReelsPlayer } from './components/animation/ReelsPlayer';
import { TopBar } from './components/studio/TopBar';
import { PlaybackBar } from './components/studio/PlaybackBar';
import { DirectorPanel } from './components/studio/DirectorPanel';
import { VideoExportModal } from './components/studio/VideoExportModal';
import { EpisodeGeneratorModal } from './components/studio/EpisodeGeneratorModal';
import { EPISODES, DEFAULT_EPISODE } from './services/scriptData';
import { soundEngine } from './services/soundEngine';
import { DialogueLine, EpisodeConfig } from './types/animation';

export const App: React.FC = () => {
  const [allEpisodes, setAllEpisodes] = useState<EpisodeConfig[]>(EPISODES);
  const [activeEpisode, setActiveEpisode] = useState<EpisodeConfig>(DEFAULT_EPISODE);

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [phoneBezel, setPhoneBezel] = useState<boolean>(true);

  // Modals
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isGeneratorModalOpen, setIsGeneratorModalOpen] = useState<boolean>(false);

  // References for animation loop
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const triggeredAudioEventsRef = useRef<Set<string>>(new Set());

  const totalDuration = activeEpisode.duration;

  // Find active scene & dialogue in the current episode
  const currentScene =
    activeEpisode.scenes.find((s) => currentTime >= s.start && currentTime <= s.end) ||
    activeEpisode.scenes[0];

  const currentDialogue: DialogueLine | null =
    currentScene.dialogues.find((d) => currentTime >= d.startTime && currentTime <= d.endTime) || null;

  // Sound event triggers based on timestamps & episode configuration
  const handleSoundTriggers = useCallback((time: number, episode: EpisodeConfig) => {
    if (isMuted) return;

    // 1. Episode: "Eline Sağlık Abi" (Barber)
    if (episode.id === 'eline_saglik') {
      if (time >= 0.5 && time < 4.2) {
        const scissorKey = `scissor_${Math.floor(time * 2.5)}`;
        if (!triggeredAudioEventsRef.current.has(scissorKey)) {
          triggeredAudioEventsRef.current.add(scissorKey);
          soundEngine.playScissorSnip();
        }
      }

      if (time >= 4.5 && time < 5.0 && !triggeredAudioEventsRef.current.has('whoosh_s2')) {
        triggeredAudioEventsRef.current.add('whoosh_s2');
        soundEngine.playTransitionWhoosh();
      }

      if (time >= 5.5 && time < 6.0 && !triggeredAudioEventsRef.current.has('shock_reveal')) {
        triggeredAudioEventsRef.current.add('shock_reveal');
        soundEngine.playShockSting();
      }

      if (time >= 6.0 && time < 8.8) {
        const brushKey = `brush_${Math.floor(time * 2)}`;
        if (!triggeredAudioEventsRef.current.has(brushKey)) {
          triggeredAudioEventsRef.current.add(brushKey);
          soundEngine.playBrushDust();
        }
      }

      if (time >= 9.2 && time < 9.4 && !triggeredAudioEventsRef.current.has('twitch_1')) {
        triggeredAudioEventsRef.current.add('twitch_1');
        soundEngine.playTwitchTick();
      }
      if (time >= 9.7 && time < 9.9 && !triggeredAudioEventsRef.current.has('twitch_2')) {
        triggeredAudioEventsRef.current.add('twitch_2');
        soundEngine.playTwitchTick();
      }

      if (time >= 13.0 && !triggeredAudioEventsRef.current.has('street_ambience')) {
        triggeredAudioEventsRef.current.add('street_ambience');
        soundEngine.startStreetAmbience();
      } else if (time < 13.0 && triggeredAudioEventsRef.current.has('street_ambience')) {
        triggeredAudioEventsRef.current.delete('street_ambience');
        soundEngine.stopStreetAmbience();
      }
    }

    // 2. Episode: "Mumu Niye Yaktın? (Yoldayım!)" [Reference Video 1]
    if (episode.id === 'mum_meselesi') {
      if (time >= 2.2 && time < 2.6 && !triggeredAudioEventsRef.current.has('mm_moto')) {
        triggeredAudioEventsRef.current.add('mm_moto');
        soundEngine.playMotorcycleRev();
      }

      if (time >= 2.6 && time < 5.5) {
        const hornKey = `horn_${Math.floor(time * 1.5)}`;
        if (!triggeredAudioEventsRef.current.has(hornKey)) {
          triggeredAudioEventsRef.current.add(hornKey);
          soundEngine.playCarHorn();
        }
      }

      if (time >= 5.6 && time < 6.0 && !triggeredAudioEventsRef.current.has('mm_steam')) {
        triggeredAudioEventsRef.current.add('mm_steam');
        soundEngine.playSteamPuff();
      }

      if (time >= 8.0 && !triggeredAudioEventsRef.current.has('mm_outro')) {
        triggeredAudioEventsRef.current.add('mm_outro');
        soundEngine.playOutroJingle();
      }
    }

    // 3. Episode: "Gece Mesajı (Sahibinden Tutkusu)" [Reference Video 2]
    if (episode.id === 'gece_mesaji') {
      if (time >= 0.2 && time < 0.6 && !triggeredAudioEventsRef.current.has('gm_ping')) {
        triggeredAudioEventsRef.current.add('gm_ping');
        soundEngine.playWhatsappChime();
      }

      if (time >= 6.6 && time < 7.0 && !triggeredAudioEventsRef.current.has('gm_rev')) {
        triggeredAudioEventsRef.current.add('gm_rev');
        soundEngine.playMotorcycleRev();
      }

      if (time >= 8.0 && !triggeredAudioEventsRef.current.has('gm_outro')) {
        triggeredAudioEventsRef.current.add('gm_outro');
        soundEngine.playOutroJingle();
      }
    }

    // 4. Episode: "Klima Kavgası (18°C Sibirya vs 42°C Cehennem)"
    if (episode.id === 'klima_kavgasi' || episode.title.toLowerCase().includes('klima')) {
      if (time >= 0.5 && time < 1.0 && !triggeredAudioEventsRef.current.has('kl_ac_wind')) {
        triggeredAudioEventsRef.current.add('kl_ac_wind');
        soundEngine.playACWind();
      }
      if (time >= 1.6 && time < 2.0 && !triggeredAudioEventsRef.current.has('kl_teeth')) {
        triggeredAudioEventsRef.current.add('kl_teeth');
        soundEngine.playTeethChatter();
      }
      if (time >= 3.6 && time < 4.1 && !triggeredAudioEventsRef.current.has('kl_heat')) {
        triggeredAudioEventsRef.current.add('kl_heat');
        soundEngine.playSweatHeatDrone();
      }
      if (time >= 5.5 && time < 6.0 && !triggeredAudioEventsRef.current.has('kl_steam')) {
        triggeredAudioEventsRef.current.add('kl_steam');
        soundEngine.playSteamPuff();
      }
      if (time >= 7.5 && !triggeredAudioEventsRef.current.has('kl_outro')) {
        triggeredAudioEventsRef.current.add('kl_outro');
        soundEngine.playOutroJingle();
      }
    }

    // 5. Layout-level audio triggers for other/AI episodes
    const activeLayout = episode.scenes.find((s) => time >= s.start && time <= s.end)?.layoutType;
    if (activeLayout === 'outro' && !triggeredAudioEventsRef.current.has(`outro_${episode.id}`)) {
      triggeredAudioEventsRef.current.add(`outro_${episode.id}`);
      soundEngine.playOutroJingle();
    }

    // Spoken dialogue lines (Browser Turkish Speech Synthesis)
    episode.scenes.forEach((scene) => {
      scene.dialogues.forEach((dlg) => {
        const speechKey = `speech_${episode.id}_${dlg.id}`;
        if (
          time >= dlg.startTime &&
          time < dlg.startTime + 0.3 &&
          !triggeredAudioEventsRef.current.has(speechKey)
        ) {
          triggeredAudioEventsRef.current.add(speechKey);
          soundEngine.speakLine(dlg.character, dlg.text);
        }
      });
    });
  }, [isMuted]);

  // Main 60fps Animation Loop
  useEffect(() => {
    lastTimeRef.current = performance.now();

    const loop = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          let nextTime = prev + delta * playbackSpeed;
          if (nextTime >= totalDuration) {
            if (isLooping) {
              nextTime = 0;
              triggeredAudioEventsRef.current.clear();
            } else {
              nextTime = totalDuration;
              setIsPlaying(false);
            }
          }
          handleSoundTriggers(nextTime, activeEpisode);
          return nextTime;
        });
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, playbackSpeed, isLooping, totalDuration, activeEpisode, handleSoundTriggers]);

  // Handle Seek
  const handleSeek = (newTime: number) => {
    const clamped = Math.max(0, Math.min(totalDuration, newTime));
    setCurrentTime(clamped);
    triggeredAudioEventsRef.current.clear();
    soundEngine.cancelSpeech();
    if (clamped < 13.0) {
      soundEngine.stopStreetAmbience();
    }
  };

  // Play Specific Scene
  const handlePlayScene = (startTime: number) => {
    handleSeek(startTime);
    setIsPlaying(true);
  };

  // Switch Episode
  const handleSelectEpisode = (ep: EpisodeConfig) => {
    setActiveEpisode(ep);
    setCurrentTime(0);
    setIsPlaying(true);
    triggeredAudioEventsRef.current.clear();
    soundEngine.cancelSpeech();
    soundEngine.stopStreetAmbience();
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundEngine.setMuted(nextMute);
  };

  // Restart from 0
  const handleRestart = () => {
    handleSeek(0);
    setIsPlaying(true);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handleSeek(Math.max(0, currentTime - 1.0));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleSeek(Math.min(totalDuration, currentTime + 1.0));
      } else if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
      } else if (e.key === 'b' || e.key === 'B') {
        setPhoneBezel((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTime, totalDuration, isMuted]);

  return (
    <div className="min-h-screen bg-[#0C0A09] text-stone-100 flex flex-col font-sans select-none antialiased">
      {/* Universal Top Bar with Episode Switcher & AI Generator Button */}
      <TopBar
        phoneBezel={phoneBezel}
        onToggleBezel={() => setPhoneBezel(!phoneBezel)}
        onRestart={handleRestart}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        currentSceneName={currentScene.title}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenGeneratorModal={() => setIsGeneratorModalOpen(true)}
        activeEpisode={activeEpisode}
        allEpisodes={allEpisodes}
        onSelectEpisode={handleSelectEpisode}
      />

      {/* Main Workspace Layout: Two-Column Studio */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 lg:gap-8">
        {/* Left Column: 9:16 Vertical Reels Player */}
        <section className="w-full sm:w-[380px] lg:w-[410px] shrink-0 flex flex-col items-center">
          <ReelsPlayer
            currentTime={currentTime}
            totalDuration={totalDuration}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onSeek={handleSeek}
            currentDialogue={currentDialogue}
            phoneBezel={phoneBezel}
            activeEpisode={activeEpisode}
          />
        </section>

        {/* Right Column: Director's Desk & Timeline Controls */}
        <section className="w-full lg:flex-1 flex flex-col gap-5 max-w-2xl min-h-[580px]">
          {/* Master Playback & Timeline Controls */}
          <PlaybackBar
            currentTime={currentTime}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onSeek={handleSeek}
            playbackSpeed={playbackSpeed}
            onChangeSpeed={setPlaybackSpeed}
            isLooping={isLooping}
            onToggleLoop={() => setIsLooping(!isLooping)}
            onOpenExportModal={() => setIsExportModalOpen(true)}
            scenes={activeEpisode.scenes}
            totalDuration={totalDuration}
          />

          {/* Director & Script Studio Panel */}
          <div className="flex-1">
            <DirectorPanel
              currentTime={currentTime}
              onSeek={handleSeek}
              onPlayScene={handlePlayScene}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
              onOpenExportModal={() => setIsExportModalOpen(true)}
              onOpenGeneratorModal={() => setIsGeneratorModalOpen(true)}
              activeEpisode={activeEpisode}
              allEpisodes={allEpisodes}
              onSelectEpisode={handleSelectEpisode}
            />
          </div>
        </section>
      </main>

      {/* 9:16 Reels Video Export Modal */}
      <VideoExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        currentTime={currentTime}
        activeEpisode={activeEpisode}
      />

      {/* AI Episode Generator Modal */}
      <EpisodeGeneratorModal
        isOpen={isGeneratorModalOpen}
        onClose={() => setIsGeneratorModalOpen(false)}
        activeEpisodeId={activeEpisode.id}
        onSelectEpisode={handleSelectEpisode}
        onAddNewEpisode={(newEp) => {
          setAllEpisodes((prev) => [newEp, ...prev]);
          handleSelectEpisode(newEp);
        }}
        allEpisodes={allEpisodes}
      />
    </div>
  );
};

export default App;
