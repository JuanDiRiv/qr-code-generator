import type { QrOutputFormat } from "@/types/qr";

export async function blobToObjectUrl(blob: Blob) {
  return URL.createObjectURL(blob);
}

export async function pngToWebp(pngBlob: Blob, quality = 0.92): Promise<Blob> {
  const url = URL.createObjectURL(pngBlob);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();

    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not supported");
    ctx.drawImage(img, 0, 0);

    const webp = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b ? resolve(b) : reject(new Error("WEBP export not supported")),
        "image/webp",
        quality
      );
    });

    return webp;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function mimeFor(format: QrOutputFormat) {
  switch (format) {
    case "png":
      return "image/png";
    case "svg":
      return "image/svg+xml";
    case "webp":
      return "image/webp";
  }
}
