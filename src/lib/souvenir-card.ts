import type { GameConfig } from "./joueur2";

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines = 99) {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y + lines * lh);
      lines++;
      line = w;
      if (lines >= maxLines) return lines;
    } else line = test;
  }
  if (line) { ctx.fillText(line, x, y + lines * lh); lines++; }
  return lines;
}

/** Draws a 1080x1350 recap image of the game and triggers its download. */
export async function downloadSouvenirCard(cfg: GameConfig) {
  await document.fonts.ready;
  const W = 1080, H = 1350, ink = "#1A1026", cream = "#FDF6E3", pink = "#FF3D7F", yellow = "#FFD43B";
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#0F0A1E"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  for (let i = 0; i < 90; i++) ctx.fillRect((i * 397) % W, (i * 233) % H, 4, 4);
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    ctx.fillStyle = ink; ctx.fillRect(x + 12, y + 12, w, h);
    ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
    ctx.lineWidth = 8; ctx.strokeStyle = ink; ctx.strokeRect(x, y, w, h);
  };
  box(60, 60, 960, 1210, cream);
  ctx.textAlign = "center"; ctx.fillStyle = pink;
  ctx.font = '40px "Press Start 2P"';
  ctx.fillText(`${cfg.p1} & ${cfg.p2}`, W / 2, 160);
  ctx.fillStyle = ink; ctx.font = '24px "Press Start 2P"';
  ctx.fillText("L'AVENTURE · PARTIE TERMINÉE", W / 2, 215);

  const photos = await Promise.all(cfg.memories.map((m) => (m.photo ? loadImg(m.photo) : Promise.resolve(null))));
  cfg.memories.slice(0, 3).forEach((m, i) => {
    const x = 105 + i * 300, y = 270, pw = 270;
    ctx.save();
    ctx.translate(x + pw / 2, y + 170); ctx.rotate(((i - 1) * 3 * Math.PI) / 180); ctx.translate(-(x + pw / 2), -(y + 170));
    box(x, y, pw, 330, "#FFFFFF");
    const img = photos[i];
    if (img) {
      const s = Math.max(230 / img.width, 230 / img.height);
      const sw = 230 / s, sh = 230 / s;
      ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x + 20, y + 20, 230, 230);
    } else {
      ctx.fillStyle = "#FFE3EC"; ctx.fillRect(x + 20, y + 20, 230, 230);
      ctx.fillStyle = pink; ctx.font = '80px "Press Start 2P"'; ctx.fillText("♥", x + pw / 2, y + 170);
    }
    ctx.fillStyle = ink; ctx.font = '13px "Press Start 2P"';
    wrap(ctx, m.title, x + pw / 2, y + 285, 240, 22, 2);
    ctx.restore();
  });

  box(110, 680, 860, 360, "#FFFFFF");
  ctx.fillStyle = ink; ctx.textAlign = "left"; ctx.font = '600 32px "Nunito"';
  wrap(ctx, cfg.finalMessage, 150, 740, 780, 44, 7);

  box(180, 1090, 720, 120, yellow);
  ctx.textAlign = "center"; ctx.fillStyle = ink; ctx.font = '18px "Press Start 2P"';
  ctx.fillText("RÉCOMPENSE DÉBLOQUÉE", W / 2, 1135);
  ctx.font = '800 38px "Nunito"';
  ctx.fillText(cfg.reward, W / 2, 1185);

  const a = document.createElement("a");
  a.download = `carte-souvenir-${cfg.p1}-${cfg.p2}.png`.toLowerCase().replace(/\s+/g, "-");
  a.href = c.toDataURL("image/png");
  document.body.appendChild(a);
  a.click();
  a.remove();
}
