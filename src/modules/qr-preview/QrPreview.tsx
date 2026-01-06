"use client";

import { useEffect, useMemo, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { Slider } from "@/components/ui";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { toQrStylingOptions } from "@/lib/qr/options";
import styles from "./QrPreview.module.scss";

export function QrPreview() {
    const payload = useQrStudioStore((s) => s.payload);
    const style = useQrStudioStore((s) => s.style);
    const zoom = useQrStudioStore((s) => s.preview.zoom);
    const showGrid = useQrStudioStore((s) => s.preview.showGrid);
    const setPreview = useQrStudioStore((s) => s.setPreview);

    const hostRef = useRef<HTMLDivElement | null>(null);
    const qrRef = useRef<QRCodeStyling | null>(null);

    const options = useMemo(() => toQrStylingOptions({ payload, style }), [payload, style]);

    useEffect(() => {
        if (!hostRef.current) return;
        if (!qrRef.current) {
            qrRef.current = new QRCodeStyling(options);
            hostRef.current.innerHTML = "";
            qrRef.current.append(hostRef.current);
            return;
        }
        const id = requestAnimationFrame(() => qrRef.current?.update(options));
        return () => cancelAnimationFrame(id);
    }, [options]);

    return (
        <div className={styles.wrap}>
            <div className={styles.toolbar}>
                <Slider
                    min={0.5}
                    max={2}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setPreview({ zoom: Number(e.currentTarget.value) })}
                    label="Zoom"
                    valueLabel={`${Math.round(zoom * 100)}%`}
                />

                <label style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: 12 }}>
                    <input
                        type="checkbox"
                        checked={showGrid}
                        onChange={(e) => setPreview({ showGrid: e.currentTarget.checked })}
                    />
                    Grid
                </label>
            </div>

            <div className={styles.panel}>
                <div className={styles.stage}>
                    {showGrid ? <div className={styles.grid} aria-hidden="true" /> : null}
                    <div style={{ transform: `scale(${zoom})` }} className={styles.canvas} ref={hostRef} />
                </div>
            </div>
        </div>
    );
}
