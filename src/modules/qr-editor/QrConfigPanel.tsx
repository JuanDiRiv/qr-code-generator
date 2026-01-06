"use client";

import { useMemo, useState } from "react";
import { Button, Dropdown, Field, Input, Slider, Tabs } from "@/components/ui";
import { useQrStudioStore } from "./store";
import type { DotsStyle, ErrorCorrectionLevel, ExportOptions, GradientType, QrOutputFormat } from "@/types/qr";
import { useToast } from "@/components/ui";
import { copyText } from "@/lib/utils/clipboard";
import { serializeEditorState } from "@/lib/qr/share";
import { ExportActions } from "@/modules/qr-export/ExportActions";
import styles from "./QrConfigPanel.module.scss";

type RightTab = "style" | "export";

const dotsOptions: Array<{ value: DotsStyle; label: string }> = [
    { value: "square", label: "Square" },
    { value: "rounded", label: "Rounded" },
    { value: "dots", label: "Dots" },
];

const gradientOptions: Array<{ value: GradientType; label: string }> = [
    { value: "none", label: "None" },
    { value: "linear", label: "Linear" },
    { value: "radial", label: "Radial" },
];

const formats: Array<{ value: QrOutputFormat; label: string }> = [
    { value: "png", label: "PNG" },
    { value: "svg", label: "SVG" },
    { value: "webp", label: "WEBP" },
];

function Presets({ onApply }: { onApply: (preset: "instagram" | "event" | "wifi" | "sticker" | "card") => void }) {
    return (
        <div className={styles.section}>
            <div className={styles.title}>Presets</div>
            <div className={styles.presetGrid}>
                <button className={styles.preset} onClick={() => onApply("instagram")}>
                    Instagram
                    <div className={styles.small}>Gradient + rounded</div>
                </button>
                <button className={styles.preset} onClick={() => onApply("event")}>
                    Event
                    <div className={styles.small}>High ECC</div>
                </button>
                <button className={styles.preset} onClick={() => onApply("wifi")}>
                    WiFi
                    <div className={styles.small}>Green accent</div>
                </button>
                <button className={styles.preset} onClick={() => onApply("sticker")}>
                    Sticker
                    <div className={styles.small}>Bold dots</div>
                </button>
                <button className={styles.preset} onClick={() => onApply("card")}>
                    Business
                    <div className={styles.small}>Clean square</div>
                </button>
            </div>
        </div>
    );
}

export function QrConfigPanel() {
    const lang = useQrStudioStore((s) => s.lang);
    const payload = useQrStudioStore((s) => s.payload);
    const style = useQrStudioStore((s) => s.style);
    const exportOpts = useQrStudioStore((s) => s.export);
    const setStyle = useQrStudioStore((s) => s.setStyle);
    const setExport = useQrStudioStore((s) => s.setExport);
    const toast = useToast();

    const [tab, setTab] = useState<RightTab>("style");

    const shareUrl = useMemo(() => {
        if (typeof window === "undefined") return "";
        const c = serializeEditorState({ payload, style, export: exportOpts });
        const url = new URL(window.location.href);
        url.pathname = "/editor";
        url.searchParams.set("c", c);
        url.searchParams.set("lang", lang);
        return url.toString();
    }, [payload, style, exportOpts, lang]);

    const onShare = async () => {
        try {
            await copyText(shareUrl);
            toast.push({ title: lang === "es" ? "Link copiado" : "Link copied", kind: "success" });
        } catch {
            toast.push({ title: lang === "es" ? "No se pudo copiar" : "Could not copy", kind: "error" });
        }
    };

    const onApplyPreset = (preset: "instagram" | "event" | "wifi" | "sticker" | "card") => {
        if (preset === "instagram") {
            setStyle({
                dotsStyle: "rounded",
                gradient: { ...style.gradient, type: "linear", start: "#60a5fa", end: "#a78bfa", rotation: 55 },
                ecc: "Q",
            });
        }
        if (preset === "event") {
            setStyle({ ecc: "H", margin: 16 });
        }
        if (preset === "wifi") {
            setStyle({ gradient: { ...style.gradient, type: "linear", start: "#22c55e", end: "#60a5fa", rotation: 30 } });
        }
        if (preset === "sticker") {
            setStyle({ dotsStyle: "dots", margin: 20, ecc: "H" });
        }
        if (preset === "card") {
            setStyle({ dotsStyle: "square", gradient: { ...style.gradient, type: "none" }, ecc: "M" });
        }

        toast.push({ title: lang === "es" ? "Preset aplicado" : "Preset applied", kind: "success" });
    };

    return (
        <div className={styles.wrap}>
            <Presets onApply={onApplyPreset} />

            <div className={styles.section}>
                <div className={styles.title}>{lang === "es" ? "Acciones" : "Actions"}</div>
                <Button onClick={onShare}>{lang === "es" ? "Compartir link" : "Share link"}</Button>
            </div>

            <Tabs
                items={[
                    { value: "style" as const, label: lang === "es" ? "Estilo" : "Style" },
                    { value: "export" as const, label: lang === "es" ? "Export" : "Export" },
                ]}
                value={tab}
                onChange={setTab}
            >
                {tab === "style" ? (
                    <div className={styles.wrap} style={{ padding: 0 }}>
                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Tamaño" : "Size"}</div>
                            <Slider
                                min={160}
                                max={980}
                                step={10}
                                value={style.size}
                                onChange={(e) => setStyle({ size: Number(e.currentTarget.value) })}
                                label="px"
                                valueLabel={`${style.size}px`}
                            />
                            <Slider
                                min={0}
                                max={48}
                                step={1}
                                value={style.margin}
                                onChange={(e) => setStyle({ margin: Number(e.currentTarget.value) })}
                                label={lang === "es" ? "Margen" : "Margin"}
                                valueLabel={`${style.margin}px`}
                            />
                        </div>

                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Corrección" : "Error correction"}</div>
                            <Dropdown
                                value={style.ecc}
                                onChange={(e) => setStyle({ ecc: e.currentTarget.value as ErrorCorrectionLevel })}
                            >
                                <option value="L">L (7%)</option>
                                <option value="M">M (15%)</option>
                                <option value="Q">Q (25%)</option>
                                <option value="H">H (30%)</option>
                            </Dropdown>
                        </div>

                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Colores" : "Colors"}</div>
                            <div className={styles.row}>
                                <div className={styles.colorRow}>
                                    <Field label={lang === "es" ? "Foreground" : "Foreground"}>
                                        <Input value={style.foreground} onChange={(e) => setStyle({ foreground: e.currentTarget.value })} />
                                    </Field>
                                    <input
                                        aria-label="Foreground color"
                                        className={styles.color}
                                        type="color"
                                        value={style.foreground}
                                        onChange={(e) => setStyle({ foreground: e.currentTarget.value })}
                                    />
                                </div>

                                <div className={styles.colorRow}>
                                    <Field label={lang === "es" ? "Background" : "Background"}>
                                        <Input value={style.background} onChange={(e) => setStyle({ background: e.currentTarget.value })} />
                                    </Field>
                                    <input
                                        aria-label="Background color"
                                        className={styles.color}
                                        type="color"
                                        value={style.background}
                                        onChange={(e) => setStyle({ background: e.currentTarget.value })}
                                    />
                                </div>
                            </div>

                            <label style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: 12 }}>
                                <input
                                    type="checkbox"
                                    checked={style.transparentBackground}
                                    onChange={(e) => setStyle({ transparentBackground: e.currentTarget.checked })}
                                />
                                {lang === "es" ? "Fondo transparente" : "Transparent background"}
                            </label>

                            <div className={styles.hr} />

                            <Dropdown
                                label={lang === "es" ? "Gradiente" : "Gradient"}
                                value={style.gradient.type}
                                onChange={(e) => setStyle({ gradient: { ...style.gradient, type: e.currentTarget.value as GradientType } })}
                            >
                                {gradientOptions.map((g) => (
                                    <option key={g.value} value={g.value}>
                                        {g.label}
                                    </option>
                                ))}
                            </Dropdown>

                            {style.gradient.type !== "none" ? (
                                <>
                                    <div className={styles.row}>
                                        <div className={styles.colorRow}>
                                            <Field label={lang === "es" ? "Inicio" : "Start"}>
                                                <Input value={style.gradient.start} onChange={(e) => setStyle({ gradient: { ...style.gradient, start: e.currentTarget.value } })} />
                                            </Field>
                                            <input
                                                aria-label="Gradient start"
                                                className={styles.color}
                                                type="color"
                                                value={style.gradient.start}
                                                onChange={(e) => setStyle({ gradient: { ...style.gradient, start: e.currentTarget.value } })}
                                            />
                                        </div>
                                        <div className={styles.colorRow}>
                                            <Field label={lang === "es" ? "Fin" : "End"}>
                                                <Input value={style.gradient.end} onChange={(e) => setStyle({ gradient: { ...style.gradient, end: e.currentTarget.value } })} />
                                            </Field>
                                            <input
                                                aria-label="Gradient end"
                                                className={styles.color}
                                                type="color"
                                                value={style.gradient.end}
                                                onChange={(e) => setStyle({ gradient: { ...style.gradient, end: e.currentTarget.value } })}
                                            />
                                        </div>
                                    </div>
                                    <Slider
                                        min={0}
                                        max={360}
                                        step={1}
                                        value={style.gradient.rotation}
                                        onChange={(e) => setStyle({ gradient: { ...style.gradient, rotation: Number(e.currentTarget.value) } })}
                                        label={lang === "es" ? "Rotación" : "Rotation"}
                                        valueLabel={`${style.gradient.rotation}°`}
                                    />
                                </>
                            ) : null}
                        </div>

                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Dots" : "Dots"}</div>
                            <Dropdown value={style.dotsStyle} onChange={(e) => setStyle({ dotsStyle: e.currentTarget.value as DotsStyle })}>
                                {dotsOptions.map((o) => (
                                    <option key={o.value} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </Dropdown>
                        </div>

                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Esquinas" : "Corners"}</div>
                            <div className={styles.row}>
                                <Dropdown
                                    label={lang === "es" ? "Corner square" : "Corner square"}
                                    value={style.cornersStyle.square || "square"}
                                    onChange={(e) => setStyle({ cornersStyle: { ...style.cornersStyle, square: e.currentTarget.value as DotsStyle } })}
                                >
                                    {dotsOptions.map((o) => (
                                        <option key={o.value} value={o.value}>
                                            {o.label}
                                        </option>
                                    ))}
                                </Dropdown>
                                <Dropdown
                                    label={lang === "es" ? "Corner dot" : "Corner dot"}
                                    value={style.cornersStyle.dot || "dots"}
                                    onChange={(e) => setStyle({ cornersStyle: { ...style.cornersStyle, dot: e.currentTarget.value as DotsStyle } })}
                                >
                                    {dotsOptions.map((o) => (
                                        <option key={o.value} value={o.value}>
                                            {o.label}
                                        </option>
                                    ))}
                                </Dropdown>
                            </div>
                        </div>

                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Logo" : "Logo"}</div>
                            <label style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: 12 }}>
                                <input
                                    type="checkbox"
                                    checked={style.logo.enabled}
                                    onChange={(e) => setStyle({ logo: { ...style.logo, enabled: e.currentTarget.checked } })}
                                />
                                {lang === "es" ? "Activar logo" : "Enable logo"}
                            </label>

                            <Field label={lang === "es" ? "Imagen" : "Image"} hint={lang === "es" ? "Arrastra o selecciona" : "Drag or select"}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        const file = e.currentTarget.files?.[0];
                                        if (!file) return;
                                        const reader = new FileReader();
                                        reader.onload = () => setStyle({ logo: { ...style.logo, dataUrl: String(reader.result), enabled: true } });
                                        reader.readAsDataURL(file);
                                    }}
                                />
                            </Field>

                            <Slider
                                min={10}
                                max={40}
                                step={1}
                                value={style.logo.sizePct}
                                onChange={(e) => setStyle({ logo: { ...style.logo, sizePct: Number(e.currentTarget.value) } })}
                                label={lang === "es" ? "Tamaño" : "Size"}
                                valueLabel={`${style.logo.sizePct}%`}
                            />
                            <Slider
                                min={0}
                                max={24}
                                step={1}
                                value={style.logo.margin}
                                onChange={(e) => setStyle({ logo: { ...style.logo, margin: Number(e.currentTarget.value) } })}
                                label={lang === "es" ? "Padding" : "Padding"}
                                valueLabel={`${style.logo.margin}px`}
                            />
                        </div>
                    </div>
                ) : (
                    <div className={styles.wrap} style={{ padding: 0 }}>
                        <div className={styles.section}>
                            <div className={styles.title}>{lang === "es" ? "Formato" : "Format"}</div>
                            <Dropdown value={exportOpts.format} onChange={(e) => setExport({ format: e.currentTarget.value as QrOutputFormat })}>
                                {formats.map((f) => (
                                    <option key={f.value} value={f.value}>
                                        {f.label}
                                    </option>
                                ))}
                            </Dropdown>

                            <div className={styles.title}>{lang === "es" ? "Resolución" : "Resolution"}</div>
                            <Dropdown
                                value={String(exportOpts.scale)}
                                onChange={(e) => setExport({ scale: Number(e.currentTarget.value) as ExportOptions["scale"] })}
                            >
                                <option value="1">1x</option>
                                <option value="2">2x</option>
                                <option value="4">4x</option>
                            </Dropdown>

                            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                <ExportActions />
                            </div>
                        </div>
                    </div>
                )}
            </Tabs>
        </div>
    );
}
