import { AnyPayloadSchema } from "./qrSchemas";
import type { QrPayload } from "@/types/qr";
import { normalizeUrl } from "@/lib/qr/payload";

export function validatePayload(
  payload: QrPayload
):
  | { ok: true; value: QrPayload }
  | { ok: false; fieldErrors: Record<string, string> } {
  const parsed = AnyPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join(".");
      fieldErrors[path || payload.type] = issue.message;
    }
    return { ok: false, fieldErrors };
  }

  // Extra URL normalization check
  if (parsed.data.type === "url") {
    const normalized = normalizeUrl(parsed.data.url);
    if (!normalized.ok)
      return { ok: false, fieldErrors: { url: normalized.error } };
    return { ok: true, value: { type: "url", url: normalized.url } };
  }

  if (parsed.data.type === "vcard" && parsed.data.website) {
    const normalized = normalizeUrl(parsed.data.website);
    if (!normalized.ok)
      return { ok: false, fieldErrors: { website: normalized.error } };
    return { ok: true, value: { ...parsed.data, website: normalized.url } };
  }

  return { ok: true, value: parsed.data };
}
