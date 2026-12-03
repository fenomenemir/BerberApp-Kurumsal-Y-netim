import { GoogleGenAI } from '@google/genai';
import { EpisodeConfig, GenerationPromptOptions } from '../types/animation';

const rawApiKey = typeof process !== 'undefined' ? (process.env.GEMINI_API_KEY || process.env.API_KEY || '') : '';
const ai = rawApiKey ? new GoogleGenAI({ apiKey: rawApiKey }) : null;

/**
 * Generate a brand-new 9:16 comedy Reels episode matching the exact style of "@cakalzekai":
 * - Relatable Turkish couple / youth dynamics
 * - High contrast (Expectation vs Reality / Misunderstanding / Chaos)
 * - 9 to 18 seconds tight pacing
 * - Dialogue cues, visual layouts, and iconic outro card
 */
export async function generateNewEpisode(options: GenerationPromptOptions): Promise<EpisodeConfig> {
  const prompt = `
Sen Türkiye'de milyonlarca izlenen "@cakalzekai" 2D animasyon Reels/TikTok serisinin baş senaristisin.
Referans tarz:
1. Kısa ve vurucu (10-15 saniye aralığında).
2. Karakterler: "Zekai" (Türk genci, hafif sakallı, iyi niyetli ama absürt durumlara düşen erkek) ve "Kız" (Zekai'nin sevgilisi/eşi, tatlı, kahve/çay seven, bazen beklenmedik tripler atan kız arkadaşı) ya da "Berber".
3. Komedi mekaniği: Yüksek beklenti vs acı gerçek, absürt zıtlıklar (Örn: Kız yatakta aşık olduğunu sanırken Zekai'nin gece 2'de Sahibinden'de kazasız boyasız araba araması; ya da Kız evde sakince 'mumu niye yaktın' diye ararken Zekai'nin motorda kornalar arasında hayatta kalma savaşı vermesi).
4. Sahne düzenleri: "living_room" (salonda kahve), "klima" (klima 18°C buz devri vs 42°C vantilatör ter savaşı), "whatsapp_bed" (yatakta telefon/WhatsApp), "split_traffic" (bölünmüş ekran: solda sakin kız, sağda kornalar dumanlar içinde Zekai), "street" (sokak), "barber" (berber salonu), "outro" (gökkuşağı dönen ışınlar, gülen emojiler, "Böyle olanlar var mı? 😂").

Konu: "${options.topic}"
Karakterler: "${options.characters}"
Süre: ${options.durationSeconds} saniye

Lütfen aşağıdaki JSON formatında geçerli bir EpisodeConfig üret (SADECE JSON döndür, markdown veya başka metin ekleme):
{
  "id": "episode_${Date.now()}",
  "title": "Bölüm Başlığı",
  "category": "İlişki & Çiftler",
  "duration": ${options.durationSeconds},
  "hookText": "Üst Başlık Kancası (Reels üstünde belirecek soru)",
  "outroQuestion": "Böyle olanlar var mı? 😂",
  "creatorHandle": "@cakalzekai",
  "description": "Kısa özet",
  "scenes": [
    {
      "id": "s1",
      "title": "SAHNE 1 — ...",
      "subtitle": "...",
      "start": 0.0,
      "end": 3.0,
      "duration": 3.0,
      "location": "...",
      "actionSummary": "...",
      "keyPunchline": "...",
      "layoutType": "living_room",
      "dialogues": [
        {
          "id": "d1",
          "character": "Kiz",
          "text": "Repliğin kendisi...",
          "startTime": 0.5,
          "endTime": 2.5
        }
      ]
    },
    {
      "id": "s2",
      "title": "SAHNE 2 — ...",
      "subtitle": "...",
      "start": 3.0,
      "end": 6.5,
      "duration": 3.5,
      "location": "...",
      "actionSummary": "...",
      "keyPunchline": "...",
      "layoutType": "split_traffic",
      "dialogues": [
        {
          "id": "d2",
          "character": "Zekai",
          "text": "Zekai repliği...",
          "startTime": 3.2,
          "endTime": 5.5
        }
      ]
    },
    {
      "id": "s3",
      "title": "SAHNE 3 — PUNCHLINE & OUTRO",
      "subtitle": "Böyle olanlar var mı? 😂",
      "start": 6.5,
      "end": ${options.durationSeconds},
      "duration": ${(options.durationSeconds - 6.5).toFixed(1)},
      "location": "Outro Renkli Ekran",
      "actionSummary": "Gökkuşağı ışınları ve gülen emojiler.",
      "keyPunchline": "Böyle olanlar var mı? @cakalzekai",
      "layoutType": "outro",
      "dialogues": []
    }
  ]
}
`;

  if (!ai) {
    return generateFallbackEpisode(options);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '';
    const parsed = JSON.parse(text);
    return parsed;
  } catch (error) {
    console.warn('Gemini API call failed or unavailable, using creative procedural fallback:', error);
    return generateFallbackEpisode(options);
  }
}

/**
 * Procedural Generator Fallback for instant, reliable episode creation without API key
 */
function generateFallbackEpisode(options: GenerationPromptOptions): EpisodeConfig {
  const safeId = `ep_custom_${Date.now()}`;
  const dur = options.durationSeconds || 12;

  if (options.topic.toLowerCase().includes('klima') || options.topic.toLowerCase().includes('derece')) {
    return {
      id: safeId,
      title: 'Klima Kavgası (18°C vs 26°C)',
      category: 'İlişki & Çiftler',
      duration: 10.0,
      hookText: 'Evdeki klima kumandasını ele geçiren çiftlerin dramı',
      outroQuestion: 'Yazın evde kutupları yaşatanlar burada mı? ❄️🔥',
      creatorHandle: '@cakalzekai',
      description: 'Zekai sıcaktan eriyip klimayı 18 dereceye alır; Kız üzerine polar hırka ve yorgan çekip tir tir titrerken isyan eder.',
      scenes: [
        {
          id: 'klima_1',
          title: 'SAHNE 1 — BUZ DEVRİ',
          subtitle: '“Burası niye Sibirya gibi?”',
          start: 0.0,
          end: 3.5,
          duration: 3.5,
          location: 'Salon kanepesi, polar hırkalı kız',
          actionSummary: 'Kız yorganın altında burnu kızarmış titrer: "Aşkım dondum ya, kaç derece bu klima?"',
          keyPunchline: '“Burası niye Sibirya gibi?”',
          layoutType: 'klima',
          dialogues: [
            {
              id: 'kd_1',
              character: 'Kiz',
              text: 'Aşkım dondum burası niye Sibirya gibi?',
              startTime: 0.5,
              endTime: 2.8,
            },
          ],
        },
        {
          id: 'klima_2',
          title: 'SAHNE 2 — ZEKAİ’NİN TER SAVAŞI',
          subtitle: '“Hava 42 derece yanıyoruz!”',
          start: 3.5,
          end: 7.5,
          duration: 4.0,
          location: 'Klima karşısında Zekai',
          actionSummary: 'Zekai vantilatör ve klima önünde tişörtünü sallamaktadır: "18’e aldım ancak nefes alıyoruz!"',
          keyPunchline: 'Zekai: “18’e aldım ancak nefes alıyoruz!”',
          layoutType: 'klima',
          dialogues: [
            {
              id: 'kd_2',
              character: 'Zekai',
              text: 'Dışarısı 42 derece yanıyoruz ancak serinledim!',
              startTime: 4.0,
              endTime: 6.8,
            },
          ],
        },
        {
          id: 'klima_3',
          title: 'SAHNE 3 — OUTRO',
          subtitle: 'Böyle olanlar var mı? 😂',
          start: 7.5,
          end: 10.0,
          duration: 2.5,
          location: 'Outro Renkli Ekran',
          actionSummary: 'Dönen gökkuşağı ışınları ve gülen emojiler.',
          keyPunchline: 'Böyle olanlar var mı? 😂 @cakalzekai',
          layoutType: 'outro',
          dialogues: [],
        },
      ],
    };
  }

  // Generic relatable couple scenario based on user input
  return {
    id: safeId,
    title: options.topic ? `${options.topic} Krizi` : 'Günün En Büyük Krizi',
    category: 'İlişki & Çiftler',
    duration: dur,
    hookText: `Sevgilimle "${options.topic || 'ufak bir konu'}" konuşmaya çalışıyorumdur`,
    outroQuestion: 'Böyle olan çiftler var mı? 😂',
    creatorHandle: '@cakalzekai',
    description: `Zekai ve sevgilisinin ${options.topic || 'günlük'} üzerine yaşadığı absürt ve trajikomik anlaşmazlık.`,
    scenes: [
      {
        id: 'gen_s1',
        title: 'SAHNE 1 — MASUM SORU',
        subtitle: 'Büyük fırtına öncesi sessizlik',
        start: 0.0,
        end: dur * 0.35,
        duration: dur * 0.35,
        location: 'Ev / Salon',
        actionSummary: 'Kız sakince kahvesini içerken beklenmedik soruyu sorar.',
        keyPunchline: `“Aşkım ${options.topic || 'bu konu'} hakkında ne düşünüyorsun?”`,
        layoutType: 'living_room',
        dialogues: [
          {
            id: 'gd_1',
            character: 'Kiz',
            text: `Aşkım ${options.topic || 'bunu'} nasıl halledeceğiz?`,
            startTime: 0.5,
            endTime: dur * 0.3,
          },
        ],
      },
      {
        id: 'gen_s2',
        title: 'SAHNE 2 — ZEKAİ’NİN KAOSU',
        subtitle: 'Beklenmeyen panik ve savunma',
        start: dur * 0.35,
        end: dur * 0.75,
        duration: dur * 0.4,
        location: 'Bölünmüş Ekran Kaos',
        actionSummary: 'Zekai durumu toparlamaya çalışırken daha da batırır!',
        keyPunchline: 'Zekai: “Ben onu öyle demek istemedim ki!”',
        layoutType: 'split_traffic',
        dialogues: [
          {
            id: 'gd_2',
            character: 'Zekai',
            text: 'Tamam sakin ol, ben onu öyle demek istemedim!',
            startTime: dur * 0.4,
            endTime: dur * 0.7,
          },
        ],
      },
      {
        id: 'gen_s3',
        title: 'SAHNE 3 — PUNCHLINE & OUTRO',
        subtitle: 'Böyle olanlar var mı? 😂',
        start: dur * 0.75,
        end: dur,
        duration: dur * 0.25,
        location: 'Outro Renkli Ekran',
        actionSummary: 'Dönen gökkuşağı ve gülen emojiler.',
        keyPunchline: 'Böyle olanlar var mı? 😂 @cakalzekai',
        layoutType: 'outro',
        dialogues: [],
      },
    ],
  };
}
