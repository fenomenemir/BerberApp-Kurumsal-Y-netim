import { SCENES, DEFAULT_EPISODE } from './scriptData';
import { DialogueLine, EpisodeConfig } from '../types/animation';

export interface RenderOptions {
  width: number;
  height: number;
  includeSubtitles?: boolean;
  watermark?: boolean;
  activeEpisode?: EpisodeConfig;
}

/**
 * High-fidelity 9:16 2D Canvas Scene Renderer for "@cakalzekai" Series
 * Renders every frame at 1080x1920 or 720x1280 with vector-level precision,
 * flat colors, clean black contours, split-screens, and dynamic typography.
 */
export function renderCanvasFrame(
  ctx: CanvasRenderingContext2D,
  currentTime: number,
  options: RenderOptions = { width: 720, height: 1280, includeSubtitles: true, watermark: true }
) {
  const { width, height, includeSubtitles = true, watermark = true, activeEpisode = DEFAULT_EPISODE } = options;

  // Scale factor relative to 720x1280 baseline
  const s = width / 720;

  ctx.save();
  ctx.clearRect(0, 0, width, height);

  // Find active scene in current episode
  const activeScene =
    activeEpisode.scenes.find((sc) => currentTime >= sc.start && currentTime <= sc.end) ||
    activeEpisode.scenes[0];

  const layout = activeScene?.layoutType || 'barber';

  const isKlimaEpisode =
    activeEpisode.id === 'klima_kavgasi' ||
    activeEpisode.title.toLowerCase().includes('klima') ||
    activeEpisode.description.toLowerCase().includes('klima');

  if (isKlimaEpisode && layout !== 'outro') {
    const isSplit = layout === 'split_traffic' || activeScene.id.includes('s2') || activeScene.id.includes('2');
    renderKlimaScene(ctx, currentTime, width, height, s, isSplit);
  } else if (layout === 'split_traffic') {
    renderSplitTraffic(ctx, currentTime, width, height, s);
  } else if (layout === 'whatsapp_bed') {
    renderWhatsappBed(ctx, currentTime, width, height, s);
  } else if (layout === 'living_room') {
    const isAngry = activeScene.id.includes('trip') || (currentTime >= 5.5 && activeEpisode.id === 'mum_meselesi');
    renderLivingRoom(ctx, currentTime, width, height, s, isAngry);
  } else if (layout === 'outro') {
    renderOutroCard(ctx, currentTime, width, height, s, activeEpisode.outroQuestion, activeEpisode.creatorHandle);
  } else if (layout === 'street') {
    renderScene4(ctx, currentTime, width, height, s);
  } else {
    // Default barber shop sequence
    if (currentTime < 4.5) {
      renderScene1(ctx, currentTime, width, height, s);
    } else if (currentTime < 9.0) {
      renderScene2(ctx, currentTime, width, height, s);
    } else if (currentTime < 13.0) {
      renderScene3(ctx, currentTime, width, height, s);
    } else {
      renderScene4(ctx, currentTime, width, height, s);
    }
  }

  // Draw Burned-in Reels Subtitles
  if (includeSubtitles) {
    renderSubtitles(ctx, currentTime, width, height, s, activeEpisode);
  }

  // Draw Top Hook Bubble (e.g. "Kocamı evde duran mumu niye yaktın diye arıyorumdur")
  if (activeEpisode.hookText && layout !== 'outro') {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    const hookW = Math.min(width * 0.88, 560 * s);
    const hookH = 50 * s;
    ctx.beginPath();
    ctx.roundRect(width / 2 - hookW / 2, 90 * s, hookW, hookH, 16 * s);
    ctx.fill();
    ctx.stroke();

    ctx.font = `bold ${16 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#18181B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(activeEpisode.hookText, width / 2, 115 * s);
    ctx.restore();
  }

  // Top/Bottom Metadata Watermark (Optional)
  if (watermark) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.roundRect(24 * s, 36 * s, 160 * s, 36 * s, 18 * s);
    ctx.fill();

    ctx.font = `bold ${14 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('9:16 REELS', 104 * s, 54 * s);

    // Bottom author tag
    ctx.font = `bold ${16 * s}px Inter, sans-serif`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.textAlign = 'left';
    ctx.fillText(activeEpisode.creatorHandle || '@cakalzekai', 36 * s, height - 48 * s);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Scene Renderer: Klima Savaşları (18°C Sibirya vs 42°C Cehennem)
 */
function renderKlimaScene(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number,
  isSplit: boolean
) {
  const shiverX = Math.sin(t * 45) * 3 * s;

  if (!isSplit) {
    // Single scene: 18°C Sibirya Buz Devri
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#E0F2FE');
    grad.addColorStop(0.5, '#BAE6FD');
    grad.addColorStop(1, '#0284C7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Wall AC Unit at top
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.roundRect(w / 2 - 180 * s, 140 * s, 360 * s, 90 * s, 16 * s);
    ctx.fill();
    ctx.stroke();

    // AC LED display showing 18°C
    ctx.fillStyle = '#082F49';
    ctx.beginPath();
    ctx.roundRect(w / 2 + 60 * s, 155 * s, 90 * s, 36 * s, 8 * s);
    ctx.fill();
    ctx.font = `bold ${20 * s}px monospace`;
    ctx.fillStyle = '#38BDF8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('18°C ❄️', w / 2 + 105 * s, 173 * s);

    // AC Louvers & Ice Cubes
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(w / 2 - 160 * s, 205 * s, 320 * s, 12 * s);
    ctx.font = `${24 * s}px sans-serif`;
    ctx.fillText('🧊   ❄️   🧊   ❄️   🧊', w / 2, 245 * s);

    // Blowing Icy Wind Gusts
    ctx.font = `bold ${16 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#0284C7';
    ctx.fillText('💨 ❄️ 18°C BUZ GİBİ ESİYOR! ❄️ 💨', w / 2, 290 * s);

    // Thermometer on left
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(30 * s, 160 * s, 110 * s, 80 * s, 12 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `bold ${12 * s}px sans-serif`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText('ODA DERECESİ', 85 * s, 185 * s);
    ctx.font = `bold ${24 * s}px monospace`;
    ctx.fillStyle = '#0284C7';
    ctx.fillText('18°C ❄️', 85 * s, 215 * s);

    // Shivering Girl under Polar Blanket
    drawKizCharacter(ctx, w / 2 + shiverX, h - 260 * s, 'angry_steaming', 'bun', s * 1.8);

    // Speech bubble
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(w / 2 - 200 * s, h - 160 * s, 400 * s, 50 * s, 20 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `bold ${16 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText('🥶 “Aşkım dondum burası niye Sibirya gibi?!”', w / 2, h - 135 * s);
  } else {
    // SPLIT SCREEN: LEFT 18°C Sibirya (w/2) vs RIGHT 42°C Cehennem (w/2)

    // LEFT: Freezing 18°C
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w / 2, h);
    ctx.clip();

    const iceGrad = ctx.createLinearGradient(0, 0, 0, h);
    iceGrad.addColorStop(0, '#E0F2FE');
    iceGrad.addColorStop(0.7, '#BAE6FD');
    iceGrad.addColorStop(1, '#0284C7');
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, w / 2, h);

    // Mini AC
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(20 * s, 140 * s, w / 2 - 40 * s, 60 * s, 10 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `bold ${14 * s}px monospace`;
    ctx.fillStyle = '#0284C7';
    ctx.textAlign = 'center';
    ctx.fillText('18°C ❄️ KLİMA', w / 4, 175 * s);

    // Shivering Girl
    drawKizCharacter(ctx, w / 4 + shiverX, h - 240 * s, 'angry_steaming', 'bun', s * 1.5);

    // Badge
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.roundRect(20 * s, h - 80 * s, 140 * s, 34 * s, 8 * s);
    ctx.fill();
    ctx.font = `bold ${13 * s}px sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('18°C SİBİRYA ❄️', 90 * s, h - 62 * s);

    ctx.restore();

    // RIGHT: Sizzling 42°C
    ctx.save();
    ctx.beginPath();
    ctx.rect(w / 2, 0, w / 2, h);
    ctx.clip();

    const heatGrad = ctx.createLinearGradient(w / 2, 0, w, h);
    heatGrad.addColorStop(0, '#FEF08A');
    heatGrad.addColorStop(0.5, '#FB923C');
    heatGrad.addColorStop(1, '#DC2626');
    ctx.fillStyle = heatGrad;
    ctx.fillRect(w / 2, 0, w / 2, h);

    // Blazing Sun
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = '#EA580C';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.arc(w - 50 * s, 160 * s, 40 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = `${30 * s}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('☀️', w - 50 * s, 160 * s);

    // Sweating Zekai pulling collar
    drawZekaiCharacter(ctx, w * 0.75, h - 240 * s, 'shocked', 'full', s * 1.6, true, false, false, true, false);

    // Badge
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(w / 2 + 20 * s, h - 80 * s, 150 * s, 34 * s, 8 * s);
    ctx.fill();
    ctx.font = `bold ${13 * s}px sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('42°C CEHENNEM 🔥', w / 2 + 95 * s, h - 62 * s);

    ctx.restore();

    // Center divider line
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    // Center Lightning
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 22 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = `${18 * s}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡', w / 2, h / 2);
  }
}

/**
 * Scene Renderer: Split Traffic & Living Room (Video 2)
 */
function renderSplitTraffic(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  // LEFT HALF: Living Room (w/2)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w / 2, h);
  ctx.clip();

  const roomGrad = ctx.createLinearGradient(0, 0, 0, h);
  roomGrad.addColorStop(0, '#FEF3C7');
  roomGrad.addColorStop(1, '#FDE68A');
  ctx.fillStyle = roomGrad;
  ctx.fillRect(0, 0, w / 2, h);

  // Sofa & coffee table
  ctx.fillStyle = 'rgba(217, 119, 6, 0.2)';
  ctx.fillRect(0, h - 340 * s, w / 2, 240 * s);

  // Girl character drinking coffee
  drawKizCharacter(ctx, w / 4, h - 240 * s, 'drinking_coffee', 'bun', s * 1.6);
  ctx.restore();

  // RIGHT HALF: Chaotic Traffic (w/2)
  ctx.save();
  ctx.beginPath();
  ctx.rect(w / 2, 0, w / 2, h);
  ctx.clip();

  const streetGrad = ctx.createLinearGradient(0, 0, 0, h);
  streetGrad.addColorStop(0, '#BAE6FD');
  streetGrad.addColorStop(0.6, '#94A3B8');
  streetGrad.addColorStop(1, '#475569');
  ctx.fillStyle = streetGrad;
  ctx.fillRect(w / 2, 0, w / 2, h);

  // Bus on left of motorcycle
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 3 * s;
  ctx.fillRect(w / 2 - 20 * s, h - 520 * s, 110 * s, 140 * s);
  ctx.strokeRect(w / 2 - 20 * s, h - 520 * s, 110 * s, 140 * s);
  ctx.fillStyle = '#059669';
  ctx.fillRect(w / 2 - 20 * s, h - 490 * s, 110 * s, 26 * s);

  // Red car on right
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(w - 90 * s, h - 480 * s, 100 * s, 120 * s);
  ctx.strokeRect(w - 90 * s, h - 480 * s, 100 * s, 120 * s);

  // Motorcycle shake
  const motoShake = Math.sin(t * 30) * 4 * s;

  // Zekai on motorcycle
  drawZekaiCharacter(
    ctx,
    w * 0.75,
    h - 320 * s + motoShake,
    'shocked',
    'full',
    0.8,
    s * 1.8,
    true,
    false,
    false,
    false
  );

  // Horn icon
  if (Math.sin(t * 8) > 0.2) {
    ctx.fillStyle = '#F59E0B';
    ctx.font = `bold ${24 * s}px sans-serif`;
    ctx.fillText('📯', w * 0.85, h - 500 * s);
  }
  ctx.restore();

  // Center vertical divider
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(w / 2, 0);
  ctx.lineTo(w / 2, h);
  ctx.stroke();

  // Center phone icon
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 20 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.font = `${18 * s}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('📞', w / 2, h / 2);
}

/**
 * Scene Renderer: WhatsApp Bedroom (Video 1)
 */
function renderWhatsappBed(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  const isGirlScene = (t >= 0 && t < 2.2) || (t >= 4.8 && t < 6.5);
  const isZekaiDark = t >= 8.2;

  if (isGirlScene) {
    // Bedroom gradient
    const bedGrad = ctx.createLinearGradient(0, 0, 0, h);
    bedGrad.addColorStop(0, '#312E81');
    bedGrad.addColorStop(0.6, '#4338CA');
    bedGrad.addColorStop(1, '#1E1B4B');
    ctx.fillStyle = bedGrad;
    ctx.fillRect(0, 0, w, h);

    // Bed pillow
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.roundRect(40 * s, h - 580 * s, w - 80 * s, 200 * s, 30 * s);
    ctx.fill();
    ctx.stroke();

    // Blanket
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.roundRect(0, h - 340 * s, w, 340 * s, [40 * s, 40 * s, 0, 0]);
    ctx.fill();
    ctx.stroke();

    // Girl in bed
    drawKizCharacter(ctx, w / 2, h - 360 * s, 'romantic_dreamy', 'waves', s * 2.2);

    // WhatsApp Overlay
    ctx.save();
    const waW = 280 * s;
    const waH = 260 * s;
    const waX = 40 * s;
    const waY = 220 * s;

    // Header
    ctx.fillStyle = '#075E54';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(waX, waY, waW, waH, 20 * s);
    ctx.fill();
    ctx.stroke();

    // WhatsApp bar
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${12 * s}px Inter, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText('Aşkım ❤️ (Çevrimiçi)', waX + 16 * s, waY + 28 * s);

    // Chat body
    ctx.fillStyle = '#ECE5DD';
    ctx.fillRect(waX + 4 * s, waY + 40 * s, waW - 8 * s, waH - 44 * s);

    // Chat bubble 1
    ctx.fillStyle = '#DCF8C6';
    ctx.beginPath();
    ctx.roundRect(waX + 30 * s, waY + 60 * s, waW - 50 * s, 40 * s, 8 * s);
    ctx.fill();
    ctx.font = `bold ${10 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#18181B';
    ctx.fillText('Geç yazıyorsan kesin...', waX + 40 * s, waY + 84 * s);

    // Chat bubble 2
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(waX + 14 * s, waY + 115 * s, 80 * s, 34 * s, 8 * s);
    ctx.fill();
    ctx.fillText('Demek? 💭', waX + 24 * s, waY + 136 * s);

    ctx.restore();
    return;
  }

  // Zekai at Night Desk
  ctx.fillStyle = isZekaiDark ? '#000000' : '#0F172A';
  ctx.fillRect(0, 0, w, h);

  if (!isZekaiDark) {
    // Desk surface
    ctx.fillStyle = '#78350F';
    ctx.fillRect(0, h - 300 * s, w, 300 * s);
  } else {
    // Screen glow
    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.beginPath();
    ctx.arc(w / 2, h - 420 * s, 120 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Zekai character
  drawZekaiCharacter(
    ctx,
    w / 2,
    h - 320 * s,
    'car_obsessed',
    'full',
    t > 6.5 ? 1.4 : 1.0,
    s * 2.2,
    t > 2.5,
    false,
    false,
    false
  );

  // Sahibinden Badge
  ctx.fillStyle = '#FACC15';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.roundRect(w - 240 * s, 240 * s, 200 * s, 68 * s, 12 * s);
  ctx.fill();
  ctx.stroke();

  ctx.font = `900 ${11 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#18181B';
  ctx.textAlign = 'left';
  ctx.fillText('🚗 SAHİBİNDEN', w - 225 * s, 262 * s);
  ctx.font = `bold ${10 * s}px Inter, sans-serif`;
  ctx.fillText('KAZASIZ BOYASIZ DEĞİŞENSİZ', w - 225 * s, 285 * s);
}

/**
 * Scene Renderer: Living Room (Video 2)
 */
function renderLivingRoom(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number,
  isAngry: boolean
) {
  const roomGrad = ctx.createLinearGradient(0, 0, 0, h);
  roomGrad.addColorStop(0, '#FEF3C7');
  roomGrad.addColorStop(1, '#FDE68A');
  ctx.fillStyle = roomGrad;
  ctx.fillRect(0, 0, w, h);

  // Sofa
  ctx.fillStyle = 'rgba(217, 119, 6, 0.2)';
  ctx.beginPath();
  ctx.roundRect(40 * s, h - 480 * s, w - 80 * s, 380 * s, 30 * s);
  ctx.fill();

  // Coffee Table
  ctx.fillStyle = '#92400E';
  ctx.fillRect(0, h - 180 * s, w, 180 * s);

  // Girl character
  drawKizCharacter(ctx, w / 2, h - 340 * s, isAngry ? 'angry_steaming' : 'drinking_coffee', 'bun', s * 2.2);

  // Steam if angry
  if (isAngry) {
    ctx.fillStyle = '#DC2626';
    ctx.font = `900 ${16 * s}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('💢 “ARAMA TAMAM!”', w / 2, 220 * s);
  }
}

/**
 * Scene Renderer: Outro Rainbow Sunburst Card (Video 2)
 */
function renderOutroCard(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number,
  question: string = 'Böyle olanlar var mı? 😂',
  handle: string = '@cakalzekai'
) {
  // Rainbow rotating rays background
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(t * 0.4);
  const colors = ['#F59E0B', '#EC4899', '#8B5CF6', '#3B82F6', '#10B981', '#EF4444'];
  const numRays = 16;
  const rayAngle = (Math.PI * 2) / numRays;

  for (let i = 0; i < numRays; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, Math.max(w, h) * 1.2, i * rayAngle, (i + 1) * rayAngle);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Floating laughing emojis
  ctx.font = `${40 * s}px sans-serif`;
  ctx.fillText('😂', 80 * s, 260 * s);
  ctx.fillText('🤣', w - 120 * s, 320 * s);
  ctx.fillText('😎', 90 * s, h - 280 * s);
  ctx.fillText('😂', w - 110 * s, h - 260 * s);

  // Center Question Card
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 8 * s;
  const cardW = Math.min(w * 0.85, 520 * s);
  const cardH = 180 * s;
  ctx.beginPath();
  ctx.roundRect(w / 2 - cardW / 2, h / 2 - cardH / 2, cardW, cardH, 24 * s);
  ctx.fill();
  ctx.stroke();

  ctx.font = `900 ${28 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#18181B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(question, w / 2, h / 2);

  // Handle Pill
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 120 * s, h / 2 + 130 * s, 240 * s, 44 * s, 22 * s);
  ctx.fill();
  ctx.font = `900 ${14 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(`📸 ${handle}`, w / 2, h / 2 + 152 * s);
}

/**
 * Character Drawer: Kiz (Female Character)
 */
function drawKizCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  emotion: 'drinking_coffee' | 'romantic_dreamy' | 'angry_steaming',
  hairStyle: 'bun' | 'waves',
  scale: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#FCE7D6';
  const shadowSkin = '#F3C5A8';
  const hairDark = '#854D0E';

  // Body / Clothes
  ctx.fillStyle = hairStyle === 'bun' ? '#7DD3FC' : '#FFFFFF';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-36, 100);
  ctx.bezierCurveTo(-30, 26, 30, 26, 36, 100);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck
  ctx.fillStyle = shadowSkin;
  ctx.fillRect(-10, 10, 20, 20);
  ctx.strokeRect(-10, 10, 20, 20);

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -10, 28, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cheeks blush
  ctx.fillStyle = 'rgba(253, 164, 175, 0.6)';
  ctx.beginPath();
  ctx.ellipse(-14, 2, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 2, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  if (emotion === 'angry_steaming') {
    // Narrowed angry side-eye
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-18, -12);
    ctx.lineTo(-6, -8);
    ctx.moveTo(6, -8);
    ctx.lineTo(18, -12);
    ctx.stroke();
    // Steam puffs
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-26, -34, 8, 0, Math.PI * 2);
    ctx.arc(-34, -42, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Big round brown eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-12, -10, 6.5, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(12, -10, 6.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#854D0E';
    ctx.beginPath();
    ctx.arc(-11, -10, 4, 0, Math.PI * 2);
    ctx.arc(13, -10, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 14, 6, 0, Math.PI);
  ctx.stroke();

  // Hair
  if (hairStyle === 'bun') {
    // Top Bun Ball
    ctx.fillStyle = hairDark;
    ctx.beginPath();
    ctx.arc(0, -42, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bangs
    ctx.beginPath();
    ctx.arc(0, -22, 28, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(24, -6);
    ctx.lineTo(-24, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Wavy flowing hair
    ctx.fillStyle = hairDark;
    ctx.beginPath();
    ctx.arc(0, -20, 32, Math.PI * 0.8, Math.PI * 2.2);
    ctx.lineTo(26, 30);
    ctx.lineTo(-26, 30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Coffee cup if drinking
  if (emotion === 'drinking_coffee') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2;
    ctx.fillRect(-10, 20, 20, 22);
    ctx.strokeRect(-10, 20, 20, 22);
  }

  ctx.restore();
}

/**
 * Scene 1: Barber Shop Interior
 */
function renderScene1(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  // Background Wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
  wallGrad.addColorStop(0, '#F5EBE1');
  wallGrad.addColorStop(1, '#EAD9C8');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h);

  // Wallpaper pinstripes
  ctx.strokeStyle = 'rgba(133, 77, 14, 0.12)';
  ctx.lineWidth = 2 * s;
  for (let x = 0; x < w; x += 36 * s) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Certificate on wall
  ctx.save();
  ctx.translate(60 * s, 140 * s);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#FEF3C7';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 3 * s;
  ctx.fillRect(0, 0, 90 * s, 120 * s);
  ctx.strokeRect(0, 0, 90 * s, 120 * s);
  ctx.fillStyle = '#78350F';
  ctx.font = `bold ${10 * s}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('USTALIK BELGESİ', 45 * s, 30 * s);
  ctx.beginPath();
  ctx.arc(45 * s, 75 * s, 20 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillText('1984', 45 * s, 79 * s);
  ctx.restore();

  // Mirror Frame
  const mirrorW = w * 0.86;
  const mirrorH = h * 0.62;
  const mirrorX = (w - mirrorW) / 2;
  const mirrorY = 160 * s;

  ctx.save();
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.roundRect(mirrorX, mirrorY, mirrorW, mirrorH, [40 * s, 40 * s, 10 * s, 10 * s]);
  ctx.fill();

  // Inner mirror glass
  const glassGrad = ctx.createLinearGradient(mirrorX, mirrorY, mirrorX, mirrorY + mirrorH);
  glassGrad.addColorStop(0, '#E0F2FE');
  glassGrad.addColorStop(1, '#F0F9FF');
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.roundRect(mirrorX + 14 * s, mirrorY + 14 * s, mirrorW - 28 * s, mirrorH - 28 * s, [32 * s, 32 * s, 6 * s, 6 * s]);
  ctx.fill();

  // Mirror diagonal shine
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.moveTo(mirrorX + 20 * s, mirrorY + 20 * s);
  ctx.lineTo(mirrorX + 160 * s, mirrorY + 20 * s);
  ctx.lineTo(mirrorX + 60 * s, mirrorY + mirrorH - 20 * s);
  ctx.lineTo(mirrorX + 20 * s, mirrorY + mirrorH - 20 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Barber Shelf
  const shelfY = mirrorY + mirrorH - 20 * s;
  ctx.fillStyle = '#92400E';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 4 * s;
  ctx.fillRect(20 * s, shelfY, w - 40 * s, 48 * s);
  ctx.strokeRect(20 * s, shelfY, w - 40 * s, 48 * s);

  // Shelf items: Cologne, Barbicide, Arko
  drawShelfItems(ctx, shelfY, s);

  // Checkerboard Floor
  drawFloor(ctx, h - 220 * s, w, 220 * s, s);

  // Barber Chair Backrest
  ctx.fillStyle = '#18181B';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 130 * s, h - 480 * s, 260 * s, 300 * s, [40 * s, 40 * s, 0, 0]);
  ctx.fill();

  // Berber character standing in background
  const scissorCycle = (t % 0.3) / 0.3;
  const isSnipping = scissorCycle > 0.4 && scissorCycle < 0.6;
  drawBerberCharacter(ctx, w / 2 + 100 * s, h - 480 * s, 'cutting', isSnipping, s * 1.5);

  // Zekai in front (Worried, full hair, shoulders shrugging on snip)
  const shoulderShake = isSnipping ? -6 * s : 0;
  drawZekaiCharacter(ctx, w / 2, h - 340 * s + shoulderShake, 'worried', 'full', 0.9, s * 2.1, false);

  // "ŞIKIR!" Onomatopoeia comic burst
  if (isSnipping) {
    ctx.save();
    ctx.translate(w / 2 + 180 * s, h - 560 * s);
    ctx.rotate(0.2);
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(-40 * s, -18 * s, 80 * s, 36 * s, 8 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `900 ${16 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#18181B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ŞIKIR!', 0, 0);
    ctx.restore();
  }
}

/**
 * Scene 2: 10 Dakika Sonra & Shock Reveal
 */
function renderScene2(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  // 4.5s to 5.4s: Blackout Screen
  if (t < 5.4) {
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    // Clock
    ctx.save();
    ctx.translate(w / 2, h / 2 - 80 * s);
    ctx.strokeStyle = '#52525B';
    ctx.lineWidth = 8 * s;
    ctx.beginPath();
    ctx.arc(0, 0, 50 * s, 0, Math.PI * 2);
    ctx.stroke();

    // Clock hands
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -32 * s);
    ctx.stroke();

    ctx.strokeStyle = '#E4E4E7';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(24 * s, 0);
    ctx.stroke();
    ctx.restore();

    // Typography: "10 DAKİKA SONRA..."
    ctx.font = `900 ${36 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('10 DAKİKA', w / 2, h / 2 + 10 * s);
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('SONRA...', w / 2, h / 2 + 56 * s);

    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 30 * s, h / 2 + 80 * s, 60 * s, 6 * s, 3 * s);
    ctx.fill();
    return;
  }

  // After 5.4s: Reveal of tragic buzzcut!
  const revealTime = t - 5.4;
  const pupilScale = Math.max(0.3, 1.0 - revealTime * 1.5); // Shrunken pupils

  // Base Room
  const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
  wallGrad.addColorStop(0, '#F5EBE1');
  wallGrad.addColorStop(1, '#EAD9C8');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h);

  // Mirror
  const mirrorW = w * 0.86;
  const mirrorH = h * 0.62;
  const mirrorX = (w - mirrorW) / 2;
  const mirrorY = 160 * s;

  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.roundRect(mirrorX, mirrorY, mirrorW, mirrorH, [40 * s, 40 * s, 10 * s, 10 * s]);
  ctx.fill();

  ctx.fillStyle = '#E0F2FE';
  ctx.beginPath();
  ctx.roundRect(mirrorX + 14 * s, mirrorY + 14 * s, mirrorW - 28 * s, mirrorH - 28 * s, [32 * s, 32 * s, 6 * s, 6 * s]);
  ctx.fill();

  drawShelfItems(ctx, mirrorY + mirrorH - 20 * s, s);
  drawFloor(ctx, h - 220 * s, w, 220 * s, s);

  // Chair
  ctx.fillStyle = '#18181B';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 130 * s, h - 480 * s, 260 * s, 300 * s, [40 * s, 40 * s, 0, 0]);
  ctx.fill();

  // Berber dusting Zekai's neck proudly with neck brush
  const brushSwing = Math.sin(t * 12) * 12 * s;
  drawBerberCharacter(ctx, w / 2 + 100 * s + brushSwing, h - 480 * s, 'dusting', false, s * 1.5);

  // Powder particles
  ctx.fillStyle = 'rgba(254, 240, 138, 0.7)';
  ctx.beginPath();
  ctx.arc(w / 2 + 60 * s + brushSwing, h - 430 * s, 4 * s, 0, Math.PI * 2);
  ctx.arc(w / 2 + 45 * s + brushSwing, h - 410 * s, 6 * s, 0, Math.PI * 2);
  ctx.fill();

  // Zekai: Shaved buzzcut with 3 strands, pinprick pupils, shock expression
  drawZekaiCharacter(ctx, w / 2, h - 340 * s, 'shocked', 'shaved', pupilScale, s * 2.1, true);

  // Comic shock lines
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 140 * s, h - 500 * s);
  ctx.lineTo(w / 2 - 170 * s, h - 520 * s);
  ctx.moveTo(w / 2 + 140 * s, h - 500 * s);
  ctx.lineTo(w / 2 + 170 * s, h - 520 * s);
  ctx.stroke();

  // "ŞIRK! ŞIRK!" sound
  ctx.save();
  ctx.font = `bold ${14 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#3F3F46';
  ctx.fillText('ŞIRK! ŞIRK!', w / 2 + 150 * s, h - 440 * s);
  ctx.restore();
}

/**
 * Scene 3: Forced Smile Close-Up
 */
function renderScene3(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  // Mirror Close-up
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#E0F2FE');
  bgGrad.addColorStop(1, '#BAE6FD');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Heavy mirror wooden border
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 16 * s;
  ctx.strokeRect(8 * s, 8 * s, w - 16 * s, h - 16 * s);

  // Eye twitch timing
  const isTwitching = (t >= 9.2 && t <= 9.45) || (t >= 9.7 && t <= 9.95);
  const isBlinking = t >= 10.0 && t <= 10.15;

  // Berber in background: Grinning with thumbs up
  drawBerberCharacter(ctx, w / 2 + 140 * s, h - 560 * s, 'thumbs_up', false, s * 1.3);

  // Zekai: Close-Up, Shaved Buzzcut + 3 Hairs, Forced teeth-clenching smile
  drawZekaiCharacter(
    ctx,
    w / 2,
    h - 260 * s,
    'forced_smile',
    'shaved',
    0.65,
    s * 2.8,
    true,
    isTwitching,
    isBlinking
  );

  // "SEĞİR!" Comic indicator
  if (isTwitching) {
    ctx.save();
    ctx.translate(w / 2 - 160 * s, h - 580 * s);
    ctx.rotate(-0.15);
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(-36 * s, -16 * s, 72 * s, 32 * s, 6 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `900 ${14 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#78350F';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SEĞİR!', 0, 0);
    ctx.restore();
  }

  // Sweat Drop
  ctx.font = `${28 * s}px sans-serif`;
  ctx.fillText('💧', w / 2 + 130 * s, h - 580 * s);
}

/**
 * Scene 4: Punchline Street & Winter Beanie
 */
function renderScene4(
  ctx: CanvasRenderingContext2D,
  t: number,
  w: number,
  h: number,
  s: number
) {
  // Punchline Zoom-Out (Scale transforms from 1.15 to 0.85)
  const zoomProgress = Math.min(1.0, Math.max(0, (t - 14.0) / 3.5));
  const zoom = 1.15 - zoomProgress * 0.3;

  ctx.save();
  ctx.translate(w / 2, h * 0.65);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -h * 0.65);

  // Sunny sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#FDE047');
  skyGrad.addColorStop(0.5, '#FED7AA');
  skyGrad.addColorStop(1, '#FDBA74');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-100, -100, w + 200, h + 200);

  // Blinding Sun with radiating rings
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(w - 90 * s, 120 * s, 60 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.arc(w - 90 * s, 120 * s, 85 * s, 0, Math.PI * 2);
  ctx.stroke();

  // Barber Shop Exterior
  ctx.fillStyle = '#F5F5F4';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 4 * s;
  ctx.fillRect(0, 180 * s, 260 * s, h - 380 * s);
  ctx.strokeRect(0, 180 * s, 260 * s, h - 380 * s);

  // Shop Sign: "BERBER SELİM"
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(20 * s, 200 * s, 220 * s, 64 * s);
  ctx.strokeRect(20 * s, 200 * s, 220 * s, 64 * s);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `900 ${18 * s}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('BERBER SELİM', 130 * s, 232 * s);
  ctx.font = `bold ${10 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#FEF08A';
  ctx.fillText('ERKEK KUAFÖRÜ', 130 * s, 252 * s);

  // Barber Pole
  drawBarberPole(ctx, 240 * s, 280 * s, s);

  // Pharmacy / City Thermometer: "38°C"
  ctx.fillStyle = '#09090B';
  ctx.fillRect(w - 200 * s, 220 * s, 110 * s, 70 * s);
  ctx.strokeRect(w - 200 * s, 220 * s, 110 * s, 70 * s);
  ctx.font = `bold ${10 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#A1A1AA';
  ctx.fillText('SICAKLIK', w - 145 * s, 238 * s);
  ctx.font = `900 ${22 * s}px monospace`;
  ctx.fillStyle = '#34D399';
  ctx.fillText('38°C', w - 145 * s, 264 * s);
  ctx.font = `bold ${9 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#FBBF24';
  ctx.fillText('GÜNEŞLİ ☀️', w - 145 * s, 280 * s);

  // Sidewalk
  ctx.fillStyle = '#A8A29E';
  ctx.fillRect(-100, h - 220 * s, w + 200, 220 * s);
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(-100, h - 220 * s);
  ctx.lineTo(w + 200, h - 220 * s);
  ctx.stroke();

  // Passerby walking in tank top & shorts
  const passerbyX = w - ((t - 13.0) * 110 * s);
  if (passerbyX > -60 && passerbyX < w + 80) {
    drawSummerPasserby(ctx, passerbyX, h - 340 * s, s);
  }

  // Zekai walking away fast: Wearing winter beanie over eyebrows!
  const isBeanieOn = t >= 14.8;
  const walkCycle = (t * 7) % (Math.PI * 2);
  const walkBounce = Math.abs(Math.sin(walkCycle)) * 10 * s;
  const zekaiX = w / 2 + Math.min(40 * s, (t - 13.0) * 20 * s);

  drawZekaiCharacter(
    ctx,
    zekaiX,
    h - 320 * s - walkBounce,
    'defeated_beanie',
    isBeanieOn ? 'beanie' : 'shaved',
    0.65,
    s * 2.1,
    true,
    false,
    false,
    false // Casual streetwear jacket instead of cape
  );

  // Muttering thought bubble: "Üç aya uzar... Sıkıntı yok."
  if (t >= 14.8 && t <= 17.8) {
    ctx.save();
    ctx.translate(zekaiX, h - 560 * s - walkBounce);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.roundRect(-100 * s, -24 * s, 200 * s, 48 * s, 12 * s);
    ctx.fill();
    ctx.stroke();

    ctx.font = `bold ${12 * s}px Inter, sans-serif`;
    ctx.fillStyle = '#18181B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('“Üç aya uzar... Sıkıntı yok.”', 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Character Drawer: Zekai
 */
function drawZekaiCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  emotion: 'worried' | 'shocked' | 'forced_smile' | 'defeated_beanie',
  hairState: 'full' | 'shaved' | 'beanie',
  pupilScale: number,
  scale: number,
  sweat: boolean = false,
  twitching: boolean = false,
  blinking: boolean = false,
  cape: boolean = true
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#F6C8A4';
  const shadowSkin = '#E5AC82';
  const hairDark = '#241B16';

  // Body / Cape
  if (cape) {
    ctx.fillStyle = '#F3F4F6';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-45, 90);
    ctx.bezierCurveTo(-40, 25, 40, 25, 45, 90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Blue stripes on cape
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 2;
    for (let lx = -30; lx <= 30; lx += 15) {
      ctx.beginPath();
      ctx.moveTo(lx, 35);
      ctx.lineTo(lx * 1.3, 90);
      ctx.stroke();
    }
  } else {
    // Streetwear Jacket
    ctx.fillStyle = '#2563EB';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-45, 90);
    ctx.bezierCurveTo(-40, 25, 40, 25, 45, 90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-10, 30);
    ctx.lineTo(0, 48);
    ctx.lineTo(10, 30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Neck
  ctx.fillStyle = shadowSkin;
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2;
  ctx.fillRect(-12, 10, 24, 25);
  ctx.strokeRect(-12, 10, 24, 25);

  // Ears
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(-32, -8, 6, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(32, -8, 6, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -12, 30, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eyebrows
  let browY = -28;
  let browAngle = 0;
  if (emotion === 'worried') {
    browAngle = 0.2;
  } else if (emotion === 'shocked') {
    browY = -36; // Raised up!
  } else if (emotion === 'forced_smile') {
    browY = twitching ? -32 : -28;
  } else if (emotion === 'defeated_beanie') {
    browY = -24;
  }

  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-20, browY + browAngle * 10);
  ctx.lineTo(-6, browY - browAngle * 10);
  ctx.moveTo(6, browY - browAngle * 10);
  ctx.lineTo(20, browY + browAngle * 10);
  ctx.stroke();

  // Eyes
  const pRadius = Math.max(1.8, 5 * pupilScale);
  const eyeH = blinking ? 1 : 6;

  // Left eye
  const lEyeOff = twitching ? -1 : 0;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(-14, -14 + lEyeOff, 6, eyeH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (!blinking) {
    ctx.fillStyle = '#18181B';
    ctx.beginPath();
    ctx.arc(-14, -14 + lEyeOff, pRadius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Right eye
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(14, -14, 6, eyeH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (!blinking) {
    ctx.fillStyle = '#18181B';
    ctx.beginPath();
    ctx.arc(14, -14, pRadius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nose
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(2, 2);
  ctx.lineTo(-3, 3);
  ctx.stroke();

  // Mouth
  if (emotion === 'forced_smile') {
    // Grimace teeth smile
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-14, 14, 28, 9, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-14, 18.5);
    ctx.lineTo(14, 18.5);
    ctx.stroke();
  } else if (emotion === 'shocked') {
    // Jaw drop
    ctx.fillStyle = '#7F1D1D';
    ctx.beginPath();
    ctx.ellipse(0, 18, 6, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Small mouth
    ctx.beginPath();
    ctx.moveTo(-8, 16);
    ctx.lineTo(8, 16);
    ctx.stroke();
  }

  // Hair
  if (hairState === 'full') {
    ctx.fillStyle = hairDark;
    ctx.beginPath();
    ctx.arc(0, -30, 32, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(28, -10);
    ctx.lineTo(-28, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hairState === 'shaved') {
    // Stubble shadow
    ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.beginPath();
    ctx.arc(-26, -16, 7, 0, Math.PI * 2);
    ctx.arc(26, -16, 7, 0, Math.PI * 2);
    ctx.fill();

    // 3 funny hairs
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -42);
    ctx.quadraticCurveTo(-6, -54, -10, -58);
    ctx.moveTo(0, -44);
    ctx.quadraticCurveTo(2, -56, 4, -60);
    ctx.moveTo(4, -42);
    ctx.quadraticCurveTo(8, -52, 12, -56);
    ctx.stroke();
  } else if (hairState === 'beanie') {
    // Heavy Winter Beanie pulled down to eyebrows
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, -38, 32, 22, 0, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Beanie cuff over forehead right above eyebrows
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(-30, -32, 60, 14, 3);
    ctx.fill();
    ctx.stroke();
  }

  // Sweat drop
  if (sweat) {
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(22, -26, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Character Drawer: Berber Selim
 */
function drawBerberCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pose: 'cutting' | 'dusting' | 'thumbs_up',
  isSnipping: boolean,
  scale: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const skin = '#F2BA91';
  const hairDark = '#1C1917';

  // Body
  ctx.fillStyle = '#E2E8F0';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-36, 100);
  ctx.bezierCurveTo(-30, 30, 30, 30, 36, 100);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dark Apron
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-24, 34);
  ctx.lineTo(24, 34);
  ctx.lineTo(28, 100);
  ctx.lineTo(-28, 100);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(-10, 12, 20, 22);
  ctx.strokeRect(-10, 12, 20, 22);

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -8, 28, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Slick Hair
  ctx.fillStyle = hairDark;
  ctx.beginPath();
  ctx.arc(0, -24, 28, Math.PI * 0.9, Math.PI * 2.1);
  ctx.lineTo(24, -8);
  ctx.lineTo(-24, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mustache
  ctx.fillStyle = hairDark;
  ctx.beginPath();
  ctx.ellipse(0, 4, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eyes smiling
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(-10, -10, 4, Math.PI, 0);
  ctx.arc(10, -10, 4, Math.PI, 0);
  ctx.stroke();

  // Arm & Prop based on Pose
  if (pose === 'cutting') {
    ctx.fillStyle = '#E2E8F0';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 2;
    // Scissors
    ctx.save();
    ctx.translate(-24, 2);
    ctx.rotate(isSnipping ? -0.4 : -0.1);
    ctx.strokeRect(-16, -2, 24, 4);
    ctx.restore();
  } else if (pose === 'dusting') {
    // Neck Brush
    ctx.fillStyle = '#B45309';
    ctx.fillRect(-28, 12, 18, 6);
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(-38, 10, 10, 10);
  } else {
    // Thumbs up
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(-26, 12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Shelf Items: Cologne, Barbicide, Arko
 */
function drawShelfItems(ctx: CanvasRenderingContext2D, y: number, s: number) {
  // Cologne 80°
  ctx.fillStyle = '#34D399';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 2 * s;
  ctx.fillRect(50 * s, y - 40 * s, 26 * s, 40 * s);
  ctx.strokeRect(50 * s, y - 40 * s, 26 * s, 40 * s);
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(56 * s, y - 50 * s, 14 * s, 10 * s);
  ctx.font = `bold ${8 * s}px Inter, sans-serif`;
  ctx.fillStyle = '#064E3B';
  ctx.textAlign = 'center';
  ctx.fillText('80°', 63 * s, y - 18 * s);

  // Arko Shaving Cream
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(90 * s, y - 28 * s, 36 * s, 28 * s);
  ctx.strokeRect(90 * s, y - 28 * s, 36 * s, 28 * s);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `900 ${8 * s}px Inter, sans-serif`;
  ctx.fillText('ARKO', 108 * s, y - 10 * s);

  // Barbicide Jar
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(140 * s, y - 46 * s, 32 * s, 46 * s);
  ctx.strokeRect(140 * s, y - 46 * s, 32 * s, 46 * s);
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(144 * s, y - 54 * s, 24 * s, 8 * s);
}

/**
 * Checkerboard Floor
 */
function drawFloor(ctx: CanvasRenderingContext2D, y: number, w: number, h: number, s: number) {
  ctx.fillStyle = '#E5E7EB';
  ctx.fillRect(0, y, w, h);
  ctx.fillStyle = 'rgba(24, 24, 27, 0.15)';
  const tileSize = 36 * s;
  for (let fx = 0; fx < w; fx += tileSize) {
    for (let fy = y; fy < y + h; fy += tileSize) {
      if ((Math.floor(fx / tileSize) + Math.floor((fy - y) / tileSize)) % 2 === 0) {
        ctx.fillRect(fx, fy, tileSize, tileSize);
      }
    }
  }
}

/**
 * Barber Pole
 */
function drawBarberPole(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#18181B';
  ctx.lineWidth = 3 * s;
  ctx.fillRect(x, y, 24 * s, 90 * s);
  ctx.strokeRect(x, y, 24 * s, 90 * s);

  ctx.fillStyle = '#EF4444';
  ctx.fillRect(x, y + 10 * s, 24 * s, 18 * s);
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(x, y + 46 * s, 24 * s, 18 * s);
}

/**
 * Summer Passerby in shorts
 */
function drawSummerPasserby(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#F43F5E';
  ctx.fillRect(-15 * s, 20 * s, 30 * s, 45 * s); // Tank top
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(-16 * s, 65 * s, 32 * s, 25 * s); // Shorts
  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.arc(0, 0, 16 * s, 0, Math.PI * 2); // Head
  ctx.fill();
  ctx.fillStyle = '#18181B';
  ctx.fillRect(-10 * s, -4 * s, 20 * s, 6 * s); // Sunglasses
  ctx.restore();
}

/**
 * Render TikTok / Reels High-Contrast Animated Subtitles
 */
function renderSubtitles(
  ctx: CanvasRenderingContext2D,
  currentTime: number,
  w: number,
  h: number,
  s: number,
  activeEpisode: EpisodeConfig = DEFAULT_EPISODE
) {
  // Find active dialogue
  let activeDlg: DialogueLine | null = null;
  for (const scene of activeEpisode.scenes) {
    for (const dlg of scene.dialogues) {
      if (currentTime >= dlg.startTime && currentTime <= dlg.endTime) {
        activeDlg = dlg;
        break;
      }
    }
    if (activeDlg) break;
  }

  if (!activeDlg) return;

  const y = h - 180 * s;

  // Speaker Badge
  ctx.save();
  const isZekai = activeDlg.character === 'Zekai';
  ctx.fillStyle = isZekai ? '#2563EB' : '#F59E0B';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 40 * s, y - 40 * s, 80 * s, 24 * s, 6 * s);
  ctx.fill();
  ctx.font = `900 ${11 * s}px Inter, sans-serif`;
  ctx.fillStyle = isZekai ? '#FFFFFF' : '#09090B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(activeDlg.character.toUpperCase(), w / 2, y - 28 * s);

  // Subtitle container card
  ctx.fillStyle = 'rgba(0, 0, 0, 0.82)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5 * s;
  const boxW = Math.min(w * 0.9, 560 * s);
  const boxH = 56 * s;
  ctx.beginPath();
  ctx.roundRect(w / 2 - boxW / 2, y - 10 * s, boxW, boxH, 14 * s);
  ctx.fill();
  ctx.stroke();

  // Words with active word bounce
  const words = activeDlg.highlightWords || [
    { word: activeDlg.text, start: activeDlg.startTime, end: activeDlg.endTime },
  ];

  ctx.font = `900 ${18 * s}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Measure total width to space words nicely
  const wordSpacings = words.map((item) => ({
    ...item,
    width: ctx.measureText(item.word).width,
    isActive: currentTime >= item.start && currentTime <= item.end,
  }));

  const totalTextW = wordSpacings.reduce((sum, item) => sum + item.width + 10 * s, 0);
  let startX = w / 2 - totalTextW / 2;

  wordSpacings.forEach((item) => {
    const curX = startX + item.width / 2;
    if (item.isActive) {
      ctx.fillStyle = '#FDE047'; // Bright Yellow
      ctx.font = `900 ${22 * s}px Inter, sans-serif`;
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 ${18 * s}px Inter, sans-serif`;
    }
    ctx.fillText(item.word, curX, y + 18 * s);
    startX += item.width + 10 * s;
  });

  ctx.restore();
}
