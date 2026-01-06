import type { QrEditorState } from "@/types/qr";
import { base64UrlDecodeUtf8, base64UrlEncodeUtf8 } from "@/lib/utils/codec";

export function serializeEditorState(
  s: Pick<QrEditorState, "payload" | "style" | "export">
) {
  return base64UrlEncodeUtf8(JSON.stringify(s));
}

export function deserializeEditorState(
  encoded: string
): Pick<QrEditorState, "payload" | "style" | "export"> | null {
  try {
    const json = base64UrlDecodeUtf8(encoded);
    const parsed = JSON.parse(json) as unknown;
    if (!parsed || typeof parsed !== "object") return null;

    const obj = parsed as any;
    if (!obj.payload || !obj.style || !obj.export) return null;
    return obj;
  } catch {
    return null;
  }
}
