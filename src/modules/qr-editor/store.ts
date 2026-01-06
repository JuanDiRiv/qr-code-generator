"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Lang,
  QrDocument,
  QrEditorState,
  QrPayload,
  QrStyle,
  ExportOptions,
} from "@/types/qr";
import { nanoid } from "@/lib/utils/nanoid";

type HistoryState = {
  items: QrDocument[];
  addFromEditor: (
    name: string,
    snapshot: Pick<QrEditorState, "payload" | "style" | "export">
  ) => void;
  remove: (id: string) => void;
  toggleFavorite: (id: string) => void;
  loadToEditor: (id: string) => void;
};

type EditorActions = {
  setLang: (lang: Lang) => void;
  setPayload: (payload: QrPayload) => void;
  setStyle: (patch: Partial<QrStyle>) => void;
  setExport: (patch: Partial<ExportOptions>) => void;
  setPreview: (patch: Partial<QrEditorState["preview"]>) => void;
  reset: () => void;
};

type Store = QrEditorState & EditorActions & { history: HistoryState };

const defaultStyle: QrStyle = {
  size: 360,
  margin: 12,
  ecc: "M",

  foreground: "#e7eef8",
  background: "#0b0f14",
  transparentBackground: false,

  gradient: {
    type: "none",
    start: "#60a5fa",
    end: "#22c55e",
    rotation: 45,
  },

  dotsStyle: "rounded",

  cornersStyle: {
    square: "square",
    dot: "dots",
  },

  logo: {
    enabled: false,
    dataUrl: undefined,
    sizePct: 22,
    margin: 6,
  },
};

const defaultExport: ExportOptions = {
  format: "png",
  scale: 2,
};

const defaultState: QrEditorState = {
  lang: "es",
  payload: { type: "url", url: "https://example.com" },
  style: defaultStyle,
  export: defaultExport,
  preview: { zoom: 1, showGrid: false },
};

export const useQrStudioStore = create<Store>()(
  persist(
    (set, get) => ({
      ...defaultState,

      setLang: (lang) => set({ lang }),
      setPayload: (payload) => set({ payload }),
      setStyle: (patch) => set({ style: { ...get().style, ...patch } }),
      setExport: (patch) => set({ export: { ...get().export, ...patch } }),
      setPreview: (patch) => set({ preview: { ...get().preview, ...patch } }),

      reset: () => set(defaultState),

      history: {
        items: [],

        addFromEditor: (name, snapshot) => {
          const doc: QrDocument = {
            id: nanoid(12),
            name: name.trim() || "Untitled",
            createdAt: Date.now(),
            favorite: false,
            payload: snapshot.payload,
            style: snapshot.style,
            export: snapshot.export,
          };
          set((s) => ({
            history: {
              ...s.history,
              items: [doc, ...s.history.items].slice(0, 200),
            },
          }));
        },

        remove: (id) =>
          set((s) => ({
            history: {
              ...s.history,
              items: s.history.items.filter((x) => x.id !== id),
            },
          })),

        toggleFavorite: (id) =>
          set((s) => ({
            history: {
              ...s.history,
              items: s.history.items.map((x) =>
                x.id === id ? { ...x, favorite: !x.favorite } : x
              ),
            },
          })),

        loadToEditor: (id) => {
          const found = get().history.items.find((x) => x.id === id);
          if (!found) return;
          set({
            payload: found.payload,
            style: found.style,
            export: found.export,
          });
        },
      },
    }),
    {
      name: "qr-studio",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        lang: s.lang,
        payload: s.payload,
        style: s.style,
        export: s.export,
        history: { items: s.history.items },
      }),
      version: 1,
    }
  )
);
