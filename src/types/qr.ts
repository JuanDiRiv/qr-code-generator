export type Lang = "es" | "en";

export type QrType =
  | "text"
  | "url"
  | "wifi"
  | "email"
  | "sms"
  | "whatsapp"
  | "vcard";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type QrOutputFormat = "png" | "svg" | "webp";

export type GradientType = "none" | "linear" | "radial";

export type DotsStyle = "square" | "rounded" | "dots";

export type WifiSecurity = "WPA" | "WEP" | "nopass";

export type QrPayload =
  | { type: "text"; text: string }
  | { type: "url"; url: string }
  | {
      type: "wifi";
      ssid: string;
      password: string;
      security: WifiSecurity;
      hidden?: boolean;
    }
  | { type: "email"; to: string; subject?: string; body?: string }
  | { type: "sms"; phone: string; message?: string }
  | { type: "whatsapp"; phone: string; message?: string }
  | {
      type: "vcard";
      firstName: string;
      lastName?: string;
      phone?: string;
      email?: string;
      website?: string;
    };

export type QrStyle = {
  size: number;
  margin: number;
  ecc: ErrorCorrectionLevel;

  foreground: string;
  background: string;
  transparentBackground: boolean;

  gradient: {
    type: GradientType;
    start: string;
    end: string;
    rotation: number; // degrees
  };

  dotsStyle: DotsStyle;

  cornersStyle: {
    square?: DotsStyle;
    dot?: DotsStyle;
  };

  logo: {
    enabled: boolean;
    dataUrl?: string;
    sizePct: number;
    margin: number;
  };
};

export type PreviewOptions = {
  zoom: number;
  showGrid: boolean;
};

export type ExportOptions = {
  format: QrOutputFormat;
  scale: 1 | 2 | 4;
};

export type QrDocument = {
  id: string;
  name: string;
  createdAt: number;
  favorite: boolean;
  payload: QrPayload;
  style: QrStyle;
  export: ExportOptions;
};

export type QrEditorState = {
  lang: Lang;
  payload: QrPayload;
  style: QrStyle;
  export: ExportOptions;
  preview: PreviewOptions;
};
