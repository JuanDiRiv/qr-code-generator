import type { Lang } from "@/types/qr";

export type Dict = Record<string, string>;

const ES: Dict = {
  editor: "Editor",
  history: "Historial",
  print: "Imprimir",
  settings: "Ajustes",
  qrType: "Tipo de QR",
  content: "Contenido",
  style: "Estilo",
  export: "Exportar",
  save: "Guardar en historial",
  share: "Compartir",
  copied: "Copiado",
  invalid: "Revisa los campos marcados",
  exportPng: "Exportar PNG",
  exportSvg: "Exportar SVG",
  exportWebp: "Exportar WEBP",
  printNow: "Imprimir",
};

const EN: Dict = {
  editor: "Editor",
  history: "History",
  print: "Print",
  settings: "Settings",
  qrType: "QR type",
  content: "Content",
  style: "Style",
  export: "Export",
  save: "Save to history",
  share: "Share",
  copied: "Copied",
  invalid: "Please fix highlighted fields",
  exportPng: "Export PNG",
  exportSvg: "Export SVG",
  exportWebp: "Export WEBP",
  printNow: "Print",
};

export function t(lang: Lang, key: string) {
  const dict = lang === "es" ? ES : EN;
  return dict[key] ?? key;
}
