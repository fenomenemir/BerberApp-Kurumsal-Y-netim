import { renderCanvasFrame, RenderOptions } from './canvasSceneRenderer';
import { soundEngine } from './soundEngine';
import { SCENES, TOTAL_DURATION, DEFAULT_EPISODE } from './scriptData';
import { EpisodeConfig } from '../types/animation';

export interface ExportProgress {
  percent: number; // 0 to 100
  currentTime: number;
  currentFrame: number;
  totalFrames: number;
  currentSceneTitle: string;
  stage: 'preparing' | 'rendering' | 'encoding' | 'completed' | 'error';
}

export interface ExportResult {
  blob: Blob;
  videoUrl: string;
  duration: number;
  width: number;
  height: number;
  sizeBytes: number;
  format: 'webm' | 'mp4';
}

export class VideoExporter {
  private isCancelled: boolean = false;

  public cancel() {
    this.isCancelled = true;
  }

  /**
   * Export the 9:16 animation to a downloadable video file.
   */
  public async renderVideo(
    options: {
      resolution: '720p' | '1080p';
      includeSubtitles: boolean;
      watermark: boolean;
      activeEpisode?: EpisodeConfig;
    },
    onProgress: (progress: ExportProgress) => void
  ): Promise<ExportResult> {
    this.isCancelled = false;

    const episode = options.activeEpisode || DEFAULT_EPISODE;
    const duration = episode.duration;
    const width = options.resolution === '1080p' ? 1080 : 720;
    const height = options.resolution === '1080p' ? 1920 : 1280;
    const fps = 30;
    const totalFrames = Math.ceil(duration * fps);

    onProgress({
      percent: 0,
      currentTime: 0,
      currentFrame: 0,
      totalFrames,
      currentSceneTitle: 'Hazırlanıyor...',
      stage: 'preparing',
    });

    // Create rendering canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      throw new Error('Canvas 2D context oluşturulamadı');
    }

    // Determine supported MediaRecorder mimeType
    const mimeTypes = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4',
    ];
    let selectedMimeType = 'video/webm';
    for (const mt of mimeTypes) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mt)) {
        selectedMimeType = mt;
        break;
      }
    }

    // Capture video stream from canvas
    const canvasStream = canvas.captureStream(fps);

    // Capture audio stream from SoundEngine
    const audioStream = soundEngine.startRecordingStream();
    const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];

    if (audioStream && audioStream.getAudioTracks().length > 0) {
      combinedTracks.push(...audioStream.getAudioTracks());
    }

    const stream = new MediaStream(combinedTracks);
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: selectedMimeType,
      videoBitsPerSecond: options.resolution === '1080p' ? 6000000 : 3500000,
    });

    const chunks: Blob[] = [];
    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    mediaRecorder.start(200);

    // Initial warm frame
    renderCanvasFrame(ctx, 0, {
      width,
      height,
      includeSubtitles: options.includeSubtitles,
      watermark: options.watermark,
      activeEpisode: episode,
    });

    // Frame-by-frame rendering loop with audio synchronization
    const frameInterval = 1000 / fps;
    const triggeredEvents = new Set<string>();

    return new Promise<ExportResult>((resolve, reject) => {
      let frameIndex = 0;

      const renderStep = () => {
        if (this.isCancelled) {
          mediaRecorder.stop();
          soundEngine.stopRecordingStream();
          soundEngine.cancelSpeech();
          reject(new Error('Render kullanıcı tarafından iptal edildi'));
          return;
        }

        const t = (frameIndex / fps);

        if (t > duration) {
          // Completed recording
          onProgress({
            percent: 100,
            currentTime: duration,
            currentFrame: totalFrames,
            totalFrames,
            currentSceneTitle: 'Video kodlanıyor...',
            stage: 'encoding',
          });

          mediaRecorder.onstop = () => {
            soundEngine.stopRecordingStream();
            soundEngine.cancelSpeech();

            const blob = new Blob(chunks, { type: selectedMimeType });
            const videoUrl = URL.createObjectURL(blob);
            const isMp4 = selectedMimeType.includes('mp4');

            onProgress({
              percent: 100,
              currentTime: duration,
              currentFrame: totalFrames,
              totalFrames,
              currentSceneTitle: 'Tamamlandı!',
              stage: 'completed',
            });

            resolve({
              blob,
              videoUrl,
              duration,
              width,
              height,
              sizeBytes: blob.size,
              format: isMp4 ? 'mp4' : 'webm',
            });
          };

          mediaRecorder.stop();
          return;
        }

        // Trigger procedural sound effects during rendering pass
        this.triggerTimedAudio(t, triggeredEvents, episode);

        // Render visual frame
        renderCanvasFrame(ctx, t, {
          width,
          height,
          includeSubtitles: options.includeSubtitles,
          watermark: options.watermark,
          activeEpisode: episode,
        });

        // Find current scene title for progress
        const activeScene = episode.scenes.find((s) => t >= s.start && t <= s.end);
        const percent = Math.min(99, Math.round((t / duration) * 100));

        onProgress({
          percent,
          currentTime: t,
          currentFrame: frameIndex,
          totalFrames,
          currentSceneTitle: activeScene?.title || `${percent}% İşlendi`,
          stage: 'rendering',
        });

        frameIndex++;
        setTimeout(renderStep, frameInterval);
      };

      // Start stepping
      renderStep();
    });
  }

  private triggerTimedAudio(t: number, triggered: Set<string>, episode: EpisodeConfig) {
    const isBarber = episode.id === 'eline_saglik';

    // Barber specific procedural sounds
    if (isBarber) {
      if (t >= 0.6 && t < 4.2) {
        const key = `sc_${Math.floor(t * 3)}`;
        if (!triggered.has(key)) {
          triggered.add(key);
          soundEngine.playScissorSnip();
        }
      }

      if (t >= 4.5 && t < 4.8 && !triggered.has('whoosh')) {
        triggered.add('whoosh');
        soundEngine.playTransitionWhoosh();
      }

      if (t >= 5.5 && t < 5.8 && !triggered.has('shock')) {
        triggered.add('shock');
        soundEngine.playShockSting();
      }

      if (t >= 6.0 && t < 8.8) {
        const key = `br_${Math.floor(t * 2)}`;
        if (!triggered.has(key)) {
          triggered.add(key);
          soundEngine.playBrushDust();
        }
      }

      if (t >= 9.2 && t < 9.4 && !triggered.has('tw1')) {
        triggered.add('tw1');
        soundEngine.playTwitchTick();
      }
      if (t >= 9.7 && t < 9.9 && !triggered.has('tw2')) {
        triggered.add('tw2');
        soundEngine.playTwitchTick();
      }

      if (t >= 13.0 && !triggered.has('ambience')) {
        triggered.add('ambience');
        soundEngine.startStreetAmbience();
      }
    }

    // Specific Reference Video Sounds
    if (episode.id === 'mum_meselesi') {
      if (t >= 2.5 && t < 5.5) {
        const hornKey = `horn_${Math.floor(t * 1.5)}`;
        if (!triggered.has(hornKey)) {
          triggered.add(hornKey);
          soundEngine.playCarHorn();
        }
      }
      if (t >= 2.3 && t < 2.7 && !triggered.has('moto_rev')) {
        triggered.add('moto_rev');
        soundEngine.playMotorcycleRev();
      }
      if (t >= 5.6 && t < 6.0 && !triggered.has('steam_puff')) {
        triggered.add('steam_puff');
        soundEngine.playSteamPuff();
      }
      if (t >= 8.0 && !triggered.has('outro_jingle')) {
        triggered.add('outro_jingle');
        soundEngine.playOutroJingle();
      }
    }

    if (episode.id === 'gece_mesaji') {
      if (t >= 0.2 && t < 0.6 && !triggered.has('wa_ping')) {
        triggered.add('wa_ping');
        soundEngine.playWhatsappChime();
      }
      if (t >= 6.6 && t < 7.0 && !triggered.has('car_rev')) {
        triggered.add('car_rev');
        soundEngine.playMotorcycleRev();
      }
      if (t >= 7.8 && !triggered.has('outro_jingle')) {
        triggered.add('outro_jingle');
        soundEngine.playOutroJingle();
      }
    }

    if (episode.id === 'klima_kavgasi' || episode.title.toLowerCase().includes('klima')) {
      if (t >= 0.5 && t < 1.0 && !triggered.has('ac_wind')) {
        triggered.add('ac_wind');
        soundEngine.playACWind();
      }
      if (t >= 1.6 && t < 2.0 && !triggered.has('teeth')) {
        triggered.add('teeth');
        soundEngine.playTeethChatter();
      }
      if (t >= 3.6 && t < 4.1 && !triggered.has('sweat_heat')) {
        triggered.add('sweat_heat');
        soundEngine.playSweatHeatDrone();
      }
      if (t >= 5.5 && t < 6.0 && !triggered.has('steam_puff_kl')) {
        triggered.add('steam_puff_kl');
        soundEngine.playSteamPuff();
      }
      if (t >= 7.5 && !triggered.has('outro_jingle_kl')) {
        triggered.add('outro_jingle_kl');
        soundEngine.playOutroJingle();
      }
    }

    // General Layout Audio Triggers for any other episode
    const currentScene = episode.scenes.find((s) => t >= s.start && t <= s.end);
    if (currentScene?.layoutType === 'outro' && !triggered.has('generic_outro')) {
      triggered.add('generic_outro');
      soundEngine.playOutroJingle();
    }

    // Speech lines for ANY active episode
    episode.scenes.forEach((scene) => {
      scene.dialogues.forEach((dlg) => {
        const key = `speech_${dlg.id}`;
        if (t >= dlg.startTime && t < dlg.startTime + 0.25 && !triggered.has(key)) {
          triggered.add(key);
          soundEngine.speakLine(dlg.character, dlg.text);
        }
      });
    });
  }

  /**
   * Helper to download the exported video blob to the user's computer.
   */
  public downloadBlob(blob: Blob, filename: string = 'Reels-Video-9x16.webm') {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  /**
   * Capture a single still frame as a PNG data URL or image download.
   */
  public captureSnapshot(
    currentTime: number,
    resolution: '720p' | '1080p' = '1080p',
    activeEpisode?: EpisodeConfig
  ): string {
    const width = resolution === '1080p' ? 1080 : 720;
    const height = resolution === '1080p' ? 1920 : 1280;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    renderCanvasFrame(ctx, currentTime, {
      width,
      height,
      includeSubtitles: true,
      watermark: true,
      activeEpisode: activeEpisode || DEFAULT_EPISODE,
    });

    return canvas.toDataURL('image/png');
  }
}

export const videoExporter = new VideoExporter();
