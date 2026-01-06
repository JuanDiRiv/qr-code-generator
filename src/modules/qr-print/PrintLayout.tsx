"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import Image from "next/image";
import { Button, Dropdown, Field, Slider } from "@/components/ui";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { toQrStylingOptions } from "@/lib/qr/options";
import { blobToObjectUrl } from "@/lib/qr/export";
import styles from "./PrintLayout.module.scss";

type Paper = "a4" | "letter";

const paperPx = {
    a4: { w: 794, h: 1123 }, // ~96dpi
    letter: { w: 816, h: 1056 },
} as const;

export function PrintLayout() {
    const lang = useQrStudioStore((s) => s.lang);
    const payload = useQrStudioStore((s) => s.payload);
    const style = useQrStudioStore((s) => s.style);

    const [paper, setPaper] = useState<Paper>("a4");
    const [cols, setCols] = useState(2);
    const [rows, setRows] = useState(3);
    const [cutGuides, setCutGuides] = useState(true);

    const [svgUrl, setSvgUrl] = useState<string | null>(null);
    const lastUrl = useRef<string | null>(null);

    const options = useMemo(() => toQrStylingOptions({ payload, style }), [payload, style]);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const qr = new QRCodeStyling({ ...options, type: "svg" });
            const blob = (await qr.getRawData("svg")) as Blob;
            if (!blob) return;
            const url = await blobToObjectUrl(blob);
            if (cancelled) {
                URL.revokeObjectURL(url);
                return;
            }
            if (lastUrl.current) URL.revokeObjectURL(lastUrl.current);
            lastUrl.current = url;
            setSvgUrl(url);
        })();

        return () => {
            cancelled = true;
        };
    }, [options]);

    const page = paperPx[paper];
    const count = cols * rows;

    return (
        <div className={styles.wrap}>
            <aside className={styles.controls}>
                <div className={styles.section}>
                    <div className={styles.title}>{lang === "es" ? "Configuración de impresión" : "Print settings"}</div>
                    <Dropdown label={lang === "es" ? "Papel" : "Paper"} value={paper} onChange={(e) => setPaper(e.currentTarget.value === "a4" ? "a4" : "letter")}>
                        <option value="a4">A4</option>
                        <option value="letter">Letter</option>
                    </Dropdown>

                    <Slider min={1} max={6} step={1} value={cols} onChange={(e) => setCols(Number(e.currentTarget.value))} label={lang === "es" ? "Columnas" : "Columns"} valueLabel={String(cols)} />
                    <Slider min={1} max={8} step={1} value={rows} onChange={(e) => setRows(Number(e.currentTarget.value))} label={lang === "es" ? "Filas" : "Rows"} valueLabel={String(rows)} />

                    <Field label={lang === "es" ? "Guías" : "Guides"}>
                        <label style={{ display: "flex", alignItems: "center", gap: 8, height: 42, color: "var(--muted)", fontSize: 12 }}>
                            <input type="checkbox" checked={cutGuides} onChange={(e) => setCutGuides(e.currentTarget.checked)} />
                            {lang === "es" ? "Guías de corte" : "Cut guides"}
                        </label>
                    </Field>

                    <Button variant="primary" onClick={() => window.print()}>
                        {lang === "es" ? "Imprimir" : "Print"}
                    </Button>

                    <div style={{ fontSize: 12, color: "var(--faint)" }}>
                        {lang === "es" ? "Imprime desde el navegador para A4/Carta." : "Use the browser print dialog for A4/Letter."}
                    </div>
                </div>
            </aside>

            <main className={styles.preview}>
                <div className={styles.sheet} style={{ width: page.w, minHeight: page.h }}>
                    <div
                        className={styles.grid}
                        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
                    >
                        {Array.from({ length: count }).map((_, idx) => (
                            <div key={idx} className={`${styles.cell} ${cutGuides ? styles.guides : ""}`.trim()}>
                                {svgUrl ? (
                                    <Image
                                        unoptimized
                                        src={svgUrl}
                                        alt="QR"
                                        width={140}
                                        height={140}
                                    />
                                ) : null}
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
