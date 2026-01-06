export function formatDateTime(ts: number, lang: "es" | "en") {
  const d = new Date(ts);
  return new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}
