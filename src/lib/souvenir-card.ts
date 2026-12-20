import { drawHero } from "./hero-canvas";
import { computeSummary, victoryMessageFor, type Chronicle } from "./chroniques";
function wrap(
  c: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  width: number,
  line: number,
  max = 20,
) {
  let current = "",
    n = 0;
  for (const word of text.split(/\s+/)) {
    const test = current ? `${current} ${word}` : word;
    if (c.measureText(test).width > width && current) {
      c.fillText(current, x, y + n * line);
      n++;
      current = word;
      if (n >= max) return n;
    } else current = test;
  }
  if (current) {
    c.fillText(current, x, y + n * line);
    n++;
  }
  return n;
}
export async function downloadSouvenirCard(config: Chronicle, scores: number[], life = 100) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1600;
  const c = canvas.getContext("2d");
  if (!c) throw new Error("Canvas unavailable");
  const bg = "#18241e",
    gold = "#d4a66e",
    ink = "#e9dfc9",
    muted = "#abb09a";
  c.fillStyle = bg;
  c.fillRect(0, 0, 1080, 1600);
  c.strokeStyle = gold;
  c.lineWidth = 2;
  c.strokeRect(36, 36, 1008, 1528);
  c.strokeRect(46, 46, 988, 1508);
  c.textAlign = "center";
  c.fillStyle = gold;
  c.font = '22px "DM Sans", sans-serif';
  c.fillText("CHRONIQUES À DEUX", 540, 115);
  c.font = '72px "Fraunces", serif';
  c.fillStyle = ink;
  c.fillText(`${config.h1.name} & ${config.h2.name}`, 540, 205);
  c.fillStyle = muted;
  c.font = '22px "DM Sans", sans-serif';
  c.fillText("LES LIENS FONT LES LÉGENDES", 540, 252);
  const rank = computeSummary(scores, life),
    power = rank.power;
  c.strokeStyle = gold;
  c.beginPath();
  c.arc(540, 350, 65, 0, Math.PI * 2);
  c.stroke();
  c.fillStyle = gold;
  c.font = '80px "Fraunces", serif';
  c.fillText(rank.rank, 540, 375);
  c.font = '17px "DM Sans", sans-serif';
  c.fillText(
    `RANG ${rank.rank} · PUISSANCE ${power.index} · RÉUSSITE ${power.average} % · BILAN ${rank.final} / 100`,
    540,
    458,
  );
  await Promise.all([drawHero(c, config.h1, 250, 268, 112), drawHero(c, config.h2, 718, 268, 112)]);
  c.textAlign = "left";
  let y = 535;
  config.memories.forEach((m, i) => {
    c.fillStyle = gold;
    c.font = '18px "DM Sans", sans-serif';
    c.fillText(`CHAPITRE 0${i + 1} · ${scores[i] ?? 0} %`, 100, y);
    c.fillStyle = ink;
    c.font = '38px "Fraunces", serif';
    c.fillText(m.title, 100, y + 45);
    c.fillStyle = muted;
    c.font = '23px "DM Sans", sans-serif';
    const lines = wrap(c, m.text, 100, y + 84, 880, 34, 4);
    y += 110 + lines * 34;
  });
  c.fillStyle = ink;
  c.font = '30px "Fraunces", serif';
  const lines = wrap(c, `« ${victoryMessageFor(config)} »`, 100, y + 10, 880, 38, 6);
  y += lines * 38 + 45;
  c.textAlign = "right";
  c.fillStyle = gold;
  c.font = '25px "Fraunces", serif';
  c.fillText(`— ${config.h1.name}`, 980, y);
  c.textAlign = "center";
  c.fillStyle = gold;
  c.font = '17px "DM Sans", sans-serif';
  c.fillText("RÉCOMPENSE DÉBLOQUÉE", 540, 1480);
  c.font = '31px "Fraunces", serif';
  c.fillText(config.reward, 540, 1520);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Could not encode card"))),
      "image/png",
    ),
  );
  const filename = `chronique-${config.h1.name.replace(/[\\/:*?"<>|]/g, "-")}-${config.h2.name.replace(/[\\/:*?"<>|]/g, "-")}.png`;
  const file = new File([blob], filename, { type: "image/png" });
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Notre carte de victoire" });
      return;
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
