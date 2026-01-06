"use client";

import { AppShell } from "@/components/shared/AppShell";
import { Button, Dropdown } from "@/components/ui";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { t } from "@/lib/utils/i18n";

export default function SettingsPage() {
  const lang = useQrStudioStore((s) => s.lang);
  const setLang = useQrStudioStore((s) => s.setLang);
  const reset = useQrStudioStore((s) => s.reset);

  return (
    <AppShell title={t(lang, "settings")}>
      <div style={{ padding: 16, display: "grid", gap: 16 }}>
        <div style={{ border: "1px solid var(--border)", borderRadius: 16, background: "var(--panel)", padding: 16, maxWidth: 720 }}>
          <div style={{ fontSize: 13, color: "var(--text)", marginBottom: 10 }}>
            {lang === "es" ? "Idioma" : "Language"}
          </div>
          <Dropdown value={lang} onChange={(e) => setLang(e.currentTarget.value === "es" ? "es" : "en")}>
            <option value="es">Español</option>
            <option value="en">English</option>
          </Dropdown>
        </div>

        <div style={{ border: "1px solid var(--border)", borderRadius: 16, background: "var(--panel)", padding: 16, maxWidth: 720, display: "grid", gap: 10 }}>
          <div style={{ fontSize: 13, color: "var(--text)" }}>
            {lang === "es" ? "Restablecer" : "Reset"}
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            {lang === "es" ? "Restaura el editor a valores por defecto." : "Restore editor defaults."}
          </div>
          <Button onClick={reset}>{lang === "es" ? "Reset editor" : "Reset editor"}</Button>
        </div>

        <div style={{ fontSize: 12, color: "var(--faint)" }}>
          QR Studio is client-only. Your history is stored in localStorage.
        </div>
      </div>
    </AppShell>
  );
}
