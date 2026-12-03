import React, { useRef, useState } from 'react';
import { Scene1BarberShop } from './Scene1BarberShop';
import { Scene2TenMinutesLater } from './Scene2TenMinutesLater';
import { Scene3ForcedSmile } from './Scene3ForcedSmile';
import { Scene4PunchlineStreet } from './Scene4PunchlineStreet';
import { SplitScreenTrafficLivingRoom } from './SplitScreenTrafficLivingRoom';
import { WhatsappBedroomScene } from './WhatsappBedroomScene';
import { LivingRoomScene } from './LivingRoomScene';
import { KlimaBattleScene } from './KlimaBattleScene';
import { OutroCard } from './OutroCard';
import { ReelsOverlay } from './ReelsOverlay';
import { CommentsDrawer } from './CommentsDrawer';
import { DialogueLine, EpisodeConfig, Viseme } from '../../types/animation';
import { Play, Pause } from 'lucide-react';

interface ReelsPlayerProps {
  currentTime: number;
  totalDuration: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onSeek: (time: number) => void;
  currentDialogue: DialogueLine | null;
  phoneBezel: boolean;
  activeEpisode: EpisodeConfig;
}

export const ReelsPlayer: React.FC<ReelsPlayerProps> = ({
  currentTime,
  totalDuration,
  isPlaying,
  onTogglePlay,
  isMuted,
  onToggleMute,
  onSeek,
  currentDialogue,
  phoneBezel,
  activeEpisode,
}) => {
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [showPlaySplash, setShowPlaySplash] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const handleScreenClick = () => {
    onTogglePlay();
    setShowPlaySplash(true);
    setTimeout(() => setShowPlaySplash(false), 500);
  };

  // Find active scene in current episode
  const activeScene =
    activeEpisode.scenes.find((s) => currentTime >= s.start && currentTime <= s.end) ||
    activeEpisode.scenes[0];

  const layout = activeScene?.layoutType || 'barber';

  // Determine current active scene rendering
  const renderCurrentScene = () => {
    // Check if current episode is Klima Battle
    const isKlimaEpisode =
      activeEpisode.id === 'klima_kavgasi' ||
      activeEpisode.title.toLowerCase().includes('klima') ||
      activeEpisode.description.toLowerCase().includes('klima');

    if (isKlimaEpisode && layout !== 'outro') {
      const isSplit = layout === 'split_traffic' || activeScene.id.includes('s2') || activeScene.id.includes('2');
      const isZekaiTalking = currentDialogue?.character === 'Zekai';
      const isKizTalking = currentDialogue?.character === 'Kiz';
      return (
        <KlimaBattleScene
          currentTime={currentTime}
          isSplit={isSplit}
          kizViseme={isKizTalking ? 'open_a' : 'closed'}
          zekaiViseme={isZekaiTalking ? 'open_a' : 'closed'}
        />
      );
    }

    if (layout === 'split_traffic') {
      const isZekaiTalking = currentDialogue?.character === 'Zekai';
      const isKizTalking = currentDialogue?.character === 'Kiz';
      return (
        <SplitScreenTrafficLivingRoom
          currentTime={currentTime}
          zekaiViseme={isZekaiTalking ? 'open_a' : 'closed'}
          kizViseme={isKizTalking ? 'open_a' : 'closed'}
        />
      );
    }

    if (layout === 'whatsapp_bed') {
      return <WhatsappBedroomScene currentTime={currentTime} />;
    }

    if (layout === 'living_room') {
      const isAngry = activeScene.id.includes('trip') || (currentTime >= 5.5 && activeEpisode.id === 'mum_meselesi');
      return (
        <LivingRoomScene
          currentTime={currentTime}
          isAngry={isAngry}
          kizViseme={currentDialogue ? 'open_a' : 'closed'}
        />
      );
    }

    if (layout === 'outro') {
      return (
        <OutroCard
          question={activeEpisode.outroQuestion}
          handle={activeEpisode.creatorHandle}
        />
      );
    }

    if (layout === 'street') {
      return <Scene4PunchlineStreet currentTime={currentTime} />;
    }

    // Default: Barber Shop sequence
    if (currentTime < 4.5) {
      return <Scene1BarberShop currentTime={currentTime} isMuted={isMuted} />;
    } else if (currentTime < 9.0) {
      return <Scene2TenMinutesLater currentTime={currentTime} />;
    } else if (currentTime < 13.0) {
      return <Scene3ForcedSmile currentTime={currentTime} />;
    } else {
      return <Scene4PunchlineStreet currentTime={currentTime} />;
    }
  };

  const containerContent = (
    <div
      ref={playerRef}
      onClick={handleScreenClick}
      className="relative w-full h-full overflow-hidden select-none cursor-pointer bg-stone-950 flex items-center justify-center"
      style={{ aspectRatio: '9/16' }}
    >
      {/* 2D Vector Animation Stage */}
      <div className="absolute inset-0 z-10">{renderCurrentScene()}</div>

      {/* Play/Pause Center Splash Icon on Click */}
      {showPlaySplash && (
        <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white animate-ping">
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-white" />
            ) : (
              <Play className="w-8 h-8 fill-white translate-x-0.5" />
            )}
          </div>
        </div>
      )}

      {/* Reels Overlay (Subtitles, Like/Comment/Share, Audio metadata, Top Hook) */}
      <ReelsOverlay
        currentTime={currentTime}
        totalDuration={totalDuration}
        currentDialogue={currentDialogue}
        isMuted={isMuted}
        onToggleMute={onToggleMute}
        onOpenComments={() => setIsCommentsOpen(true)}
        overlayVisible={overlayVisible}
        onToggleOverlayVisible={() => setOverlayVisible(!overlayVisible)}
        onSeek={onSeek}
        hookText={activeEpisode.hookText}
        creatorHandle={activeEpisode.creatorHandle}
      />

      {/* Interactive Comments Drawer */}
      <CommentsDrawer
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
      />
    </div>
  );

  if (phoneBezel) {
    return (
      <div className="relative mx-auto rounded-[46px] p-3.5 bg-stone-900 border-[6px] border-stone-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10 max-h-[86vh] flex items-center justify-center">
        {/* Dynamic Island / Speaker notch */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-40 flex items-center justify-between px-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-blue-900/60" />
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-stone-800" />
        </div>

        {/* Inner Phone Screen rounded corners */}
        <div className="w-full h-full rounded-[36px] overflow-hidden relative shadow-inner">
          {containerContent}
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto rounded-2xl overflow-hidden border border-stone-800 shadow-2xl max-h-[86vh] flex items-center justify-center">
      {containerContent}
    </div>
  );
};
