export type SceneId = 'scene1' | 'scene2' | 'scene3' | 'scene4' | 'scene_outro';

export type Viseme = 
  | 'closed'
  | 'open_a'
  | 'open_e'
  | 'round_o'
  | 'small_u'
  | 'forced_smile'
  | 'shock_open'
  | 'nervous_wobble'
  | 'screaming'
  | 'dreamy_smile';

export type ZekaiEmotion = 
  | 'worried'         // Sahne 1: Hafif endişeli
  | 'shocked'         // Sahne 2: Göz bebekleri küçülmüş, donup kalmış
  | 'forced_smile'    // Sahne 3: Göz seğirmesi, zoraki gülüş
  | 'defeated_beanie' // Sahne 4: Çaresiz, bereyi takmış, hızlı yürüyüş
  | 'traffic_panic'   // Motosiklet üzerinde panik bağırma
  | 'car_obsessed'    // Gözleri faltaşı gibi açılmış, Sahibinden aşkı
  | 'neutral';

export type KizEmotion =
  | 'romantic_dreamy' // Yatakta pijamalı tatlı tatlı gülümseme
  | 'drinking_coffee' // Salonda huzurla kahve yudumlama
  | 'angry_steaming'  // Başından dumanlar çıkan trip mimikleri
  | 'neutral';

export type CharacterType = 'Zekai' | 'Berber' | 'Kiz' | 'DisSes';

export interface DialogueLine {
  id: string;
  character: CharacterType;
  text: string;
  startTime: number; // in seconds
  endTime: number;
  highlightWords?: { word: string; start: number; end: number }[];
}

export interface SceneConfig {
  id: string;
  title: string;
  subtitle: string;
  start: number;
  end: number;
  duration: number;
  location: string;
  actionSummary: string;
  keyPunchline: string;
  dialogues: DialogueLine[];
  camera?: {
    initialZoom: number;
    targetZoom: number;
    panY: number;
  };
  layoutType?: 'barber' | 'split_traffic' | 'whatsapp_bed' | 'living_room' | 'street' | 'klima' | 'outro';
}

export interface EpisodeConfig {
  id: string;
  title: string;
  category: string;
  duration: number;
  hookText: string;
  outroQuestion: string;
  creatorHandle: string;
  description: string;
  scenes: SceneConfig[];
}

export interface CommentItem {
  id: string;
  user: string;
  handle: string;
  avatarColor: string;
  likes: number;
  timeAgo: string;
  comment: string;
}

export interface GenerationPromptOptions {
  topic: string;
  characters: 'zekai_and_kiz' | 'zekai_and_berber' | 'zekai_and_friend';
  vibe: 'relatable_couple' | 'turkish_guy_problems' | 'daily_absurdity';
  durationSeconds: 10 | 15 | 18;
}
