export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

export async function copyBlob(blob: Blob, mime: string) {
  const anyWindow = window as unknown as {
    ClipboardItem?: typeof ClipboardItem;
  };
  if (!("clipboard" in navigator) || !anyWindow.ClipboardItem) {
    throw new Error("Clipboard binary not supported");
  }
  const item = new anyWindow.ClipboardItem({ [mime]: blob });
  await navigator.clipboard.write([item]);
}
