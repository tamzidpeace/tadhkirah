import { Share } from '@capacitor/share';
import { getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language } from '../types/tadhkirah';

export function formatCardPlainText(card: IlmCardData, language: Language): string {
  const parts: string[] = [];
  parts.push(`${card.title[language]} (${getCategoryLabel(card.category, language)})`);
  if (card.arabic) parts.push(`\n${card.arabic}`);
  if (card.transliteration) parts.push(`\n${card.transliteration[language]}`);
  parts.push(`\n${card.meaning[language]}`);
  parts.push(`\n— ${card.reference[language]} (${getGradeLabel(card.grade, language)})`);
  parts.push(`\nTadhkirah (تَذْكِرَة — তাযকিরাহ)`);
  return parts.join('\n');
}

export async function copyCardText(card: IlmCardData, language: Language): Promise<boolean> {
  const text = formatCardPlainText(card, language);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string,
): string[] {
  ctx.font = font;
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function renderCardPosterBlob(card: IlmCardData, language: Language): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Cosmic emerald night gradient background
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, '#0F362B');
  bg.addColorStop(0.5, '#071B15');
  bg.addColorStop(1, '#040F0D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Ambient emerald & gold glow
  const glow1 = ctx.createRadialGradient(540, 380, 40, 540, 380, 480);
  glow1.addColorStop(0, 'rgba(56, 201, 152, 0.18)');
  glow1.addColorStop(1, 'rgba(56, 201, 152, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1080, 1350);

  const glow2 = ctx.createRadialGradient(540, 960, 40, 540, 960, 420);
  glow2.addColorStop(0, 'rgba(226, 186, 102, 0.13)');
  glow2.addColorStop(1, 'rgba(226, 186, 102, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle gold frame border
  ctx.strokeStyle = 'rgba(226, 186, 102, 0.32)';
  ctx.lineWidth = 3;
  ctx.roundRect(54, 54, 972, 1242, 42);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(226, 186, 102, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.roundRect(72, 72, 936, 1206, 32);
  ctx.stroke();

  // Top category pill
  const catLabel = `${getCategoryLabel(card.category, language)} · ${getGradeLabel(card.grade, language)}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2BA66';
  ctx.font = '600 28px "Plus Jakarta Sans", "Hind Siliguri", sans-serif';
  ctx.fillText(catLabel, 540, 165);

  // Subtle title
  ctx.fillStyle = '#ADC2B9';
  ctx.font = '500 32px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(card.title[language], 540, 224);

  const contentX = 540;
  const maxWidth = 820;
  let y = 410;

  if (card.arabic) {
    ctx.direction = 'rtl';
    ctx.fillStyle = '#F6F1E6';
    const arFont = '400 58px "Amiri", serif';
    const arLines = wrapText(ctx, card.arabic, maxWidth, arFont);
    const totalArHeight = arLines.length * 98;
    y = Math.max(360, 560 - totalArHeight / 2);
    for (const line of arLines) {
      ctx.fillText(line, contentX, y);
      y += 98;
    }
    ctx.direction = 'ltr';

    // Gold divider
    y += 18;
    ctx.strokeStyle = 'rgba(226, 186, 102, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(470, y);
    ctx.lineTo(610, y);
    ctx.stroke();
    y += 68;
  } else {
    y = 540;
  }

  // Meaning
  ctx.fillStyle = card.arabic ? '#E9E3D5' : '#F6F1E6';
  const meaningFont =
    language === 'bn'
      ? `500 ${card.arabic ? 34 : 46}px "Noto Serif Bengali", "Hind Siliguri", sans-serif`
      : `500 ${card.arabic ? 38 : 50}px "Cormorant Garamond", "Plus Jakarta Sans", serif`;
  const mLines = wrapText(ctx, card.meaning[language], maxWidth, meaningFont);
  const lineH = card.arabic ? 58 : 74;
  for (const line of mLines) {
    ctx.fillText(line, contentX, y);
    y += lineH;
  }

  // Reference near bottom
  ctx.fillStyle = '#E2BA66';
  ctx.font = '600 28px "Plus Jakarta Sans", "Hind Siliguri", sans-serif';
  ctx.fillText(card.reference[language], 540, 1135);

  // Branding footer
  ctx.fillStyle = '#7C998E';
  ctx.font = '600 26px "Cormorant Garamond", serif';
  ctx.fillText('Tadhkirah  •  تَذْكِرَة  •  তাযকিরাহ', 540, 1215);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function shareOrDownloadCard(
  card: IlmCardData,
  language: Language,
  mode: 'share' | 'download' = 'share',
): Promise<'shared' | 'downloaded' | 'copied'> {
  const blob = await renderCardPosterBlob(card, language);
  const fileName = `tadhkirah-${card.id}.png`;

  if (mode === 'share' && blob && typeof navigator !== 'undefined' && navigator.share) {
    const file = new File([blob], fileName, { type: 'image/png' });
    if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: `Tadhkirah — ${card.title[language]}`,
          text: formatCardPlainText(card, language),
          files: [file],
        });
        return 'shared';
      } catch {
        // User cancelled or unsupported file share; fall through to download
      }
    }
  }

  if (mode === 'share') {
    try {
      await Share.share({
        title: `Tadhkirah — ${card.title[language]}`,
        text: formatCardPlainText(card, language),
      });
      return 'shared';
    } catch {
      // Fallback to poster download
    }
  }

  if (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return 'downloaded';
  }

  await copyCardText(card, language);
  return 'copied';
}
