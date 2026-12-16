import { MAX_PHOTO_CHARS } from "./chroniques";

/** Resizes a chosen picture in the browser so it stays light enough to save and share. */
export async function compressPhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("not-an-image");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    for (const [edge, quality] of [
      [900, 0.74],
      [720, 0.68],
      [560, 0.6],
      [420, 0.55],
    ] as const) {
      const scale = Math.min(1, edge / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("no-canvas");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/jpeg", quality);
      if (data.length <= MAX_PHOTO_CHARS) return data;
    }
    throw new Error("too-large");
  } finally {
    URL.revokeObjectURL(url);
  }
}
