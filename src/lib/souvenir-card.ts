import { calculateAttack, type GameConfig } from "./joueur2";

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines = 99) {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      lines++;
      line = word;
      if (lines >= maxLines) return lines;
    } else line = test;
  }
  if (line) { ctx.fillText(line, x, y + lines * lineHeight); lines++; }
  return lines;
}

function panel(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, fill: string) {
  ctx.save();
  ctx.shadowColor = "rgba(91,70,56,0.14)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 28);
  ctx.fill();
  ctx.restore();
}

/** Draws a warm 1080x1350 recap image and triggers its download. */
export async function downloadSouvenirCard(config: GameConfig, scores: number[] = []) {
  await document.fonts.ready;
  const width = 1080;
  const height = 1350;
  const ink = "#5B4638";
  const cream = "#FFF9E9";
  const green = "#71865A";
  const gold = "#E8C374";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#E8E4C7");
  sky.addColorStop(0.45, "#F6E9CF");
  sky.addColorStop(1, "#F9F2E2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  for (let index = 0; index < 35; index++) {
    ctx.beginPath();
    ctx.arc((index * 397) % width, (index * 233) % height, 3 + (index % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  panel(ctx, 55, 55, 970, 1240, cream);
  ctx.textAlign = "center";
  ctx.fillStyle = green;
  ctx.font = '700 54px "Fredoka", sans-serif';
  ctx.fillText(`${config.p1} & ${config.p2}`, width / 2, 155);
  ctx.fillStyle = ink;
  ctx.font = '600 25px "Nunito", sans-serif';
  ctx.fillText("NOTRE AVENTURE DANS LA VALLÉE", width / 2, 205);

  const photos = await Promise.all(config.memories.map((memory) => memory.photo ? loadImg(memory.photo) : Promise.resolve(null)));
  config.memories.slice(0, 3).forEach((memory, index) => {
    const x = 100 + index * 300;
    const y = 260;
    panel(ctx, x, y, 280, 345, "#FFFFFF");
    const image = photos[index];
    if (image) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x + 20, y + 20, 240, 230, 20);
      ctx.clip();
      const scale = Math.max(240 / image.width, 230 / image.height);
      const sourceWidth = 240 / scale;
      const sourceHeight = 230 / scale;
      ctx.drawImage(image, (image.width - sourceWidth) / 2, (image.height - sourceHeight) / 2, sourceWidth, sourceHeight, x + 20, y + 20, 240, 230);
      ctx.restore();
    } else {
      ctx.fillStyle = "#E8E4C7";
      ctx.beginPath();
      ctx.roundRect(x + 20, y + 20, 240, 230, 20);
      ctx.fill();
      ctx.fillStyle = "#D98478";
      ctx.font = '700 88px "Fredoka", sans-serif';
      ctx.fillText("♥", x + 140, y + 165);
    }
    ctx.fillStyle = ink;
    ctx.font = '700 18px "Nunito", sans-serif';
    wrap(ctx, memory.title, x + 140, y + 292, 235, 25, 2);
  });

  const attack = calculateAttack(scores);
  panel(ctx, 105, 640, 870, 105, "#EEF0DC");
  ctx.fillStyle = green;
  ctx.font = '700 25px "Fredoka", sans-serif';
  ctx.fillText(scores.length ? `Mini-jeux : ${scores.join(" % · ")} %  →  ATK ${attack.atk}` : "Notre aventure en équipe", width / 2, 705);

  panel(ctx, 105, 775, 870, 300, "#FFFFFF");
  ctx.fillStyle = ink;
  ctx.textAlign = "left";
  ctx.font = '600 32px "Nunito", sans-serif';
  wrap(ctx, config.finalMessage, 150, 845, 780, 44, 5);
  ctx.textAlign = "right";
  ctx.font = '700 28px "Nunito", sans-serif';
  ctx.fillText(`— ${config.p1}`, 925, 1035);

  panel(ctx, 165, 1110, 750, 120, gold);
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = '700 20px "Fredoka", sans-serif';
  ctx.fillText("RÉCOMPENSE DÉBLOQUÉE", width / 2, 1155);
  ctx.font = '800 36px "Nunito", sans-serif';
  ctx.fillText(config.reward, width / 2, 1205);

  const link = document.createElement("a");
  link.download = `carte-souvenir-${config.p1}-${config.p2}.png`.toLowerCase().replace(/\s+/g, "-");
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  link.remove();
}
