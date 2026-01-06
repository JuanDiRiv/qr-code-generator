import type { QrPayload } from "@/types/qr";

export function normalizeUrl(
  input: string
): { ok: true; url: string } | { ok: false; error: string } {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: "URL required" };

  const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (!u.hostname) return { ok: false, error: "Invalid URL" };
    return { ok: true, url: u.toString() };
  } catch {
    return { ok: false, error: "Invalid URL" };
  }
}

function escWifi(value: string) {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replaceAll(":", "\\:");
}

export function buildQrData(payload: QrPayload): string {
  switch (payload.type) {
    case "text":
      return payload.text;
    case "url": {
      const normalized = normalizeUrl(payload.url);
      return normalized.ok ? normalized.url : payload.url;
    }
    case "wifi": {
      const t = payload.security;
      const s = escWifi(payload.ssid);
      const p = escWifi(payload.password || "");
      const h = payload.hidden ? "true" : "false";
      return `WIFI:T:${t};S:${s};P:${p};H:${h};;`;
    }
    case "email": {
      const to = payload.to;
      const subject = payload.subject
        ? encodeURIComponent(payload.subject)
        : "";
      const body = payload.body ? encodeURIComponent(payload.body) : "";
      const qs = new URLSearchParams();
      if (subject) qs.set("subject", payload.subject!);
      if (body) qs.set("body", payload.body!);
      const tail = qs.toString();
      return `mailto:${to}${tail ? `?${tail}` : ""}`;
    }
    case "sms": {
      const phone = payload.phone;
      const msg = payload.message?.trim();
      return msg ? `SMSTO:${phone}:${msg}` : `SMSTO:${phone}:`;
    }
    case "whatsapp": {
      const phone = payload.phone.replaceAll(/\D+/g, "");
      const msg = payload.message?.trim();
      const base = `https://wa.me/${phone}`;
      return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
    }
    case "vcard": {
      const lines: string[] = [];
      lines.push("BEGIN:VCARD");
      lines.push("VERSION:3.0");
      const fn = [payload.firstName, payload.lastName]
        .filter(Boolean)
        .join(" ");
      lines.push(`N:${payload.lastName || ""};${payload.firstName};;;`);
      lines.push(`FN:${fn}`);
      if (payload.phone) lines.push(`TEL;TYPE=CELL:${payload.phone}`);
      if (payload.email) lines.push(`EMAIL:${payload.email}`);
      if (payload.website) lines.push(`URL:${payload.website}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
  }
}
