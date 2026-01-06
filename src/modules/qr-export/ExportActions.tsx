"use client";

import { useMemo, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { Button } from "@/components/ui";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { toQrStylingOptions } from "@/lib/qr/options";
import { downloadBlob } from "@/lib/utils/download";
import { copyBlob } from "@/lib/utils/clipboard";
import { mimeFor, pngToWebp } from "@/lib/qr/export";
import { useToast } from "@/components/ui";

function smartFilename(type: string, format: string) {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`;
    return `qr_${type}_${stamp}.${format}`;
}

export function ExportActions() {
    const payload = useQrStudioStore((s) => s.payload);
    const style = useQrStudioStore((s) => s.style);
    const exportOpts = useQrStudioStore((s) => s.export);
    const lang = useQrStudioStore((s) => s.lang);
    const toast = useToast();

    const options = useMemo(() => toQrStylingOptions({ payload, style }), [payload, style]);
    const working = useRef(false);

    const run = async (format: "png" | "svg" | "webp", toClipboard: boolean) => {
        if (working.current) return;
        working.current = true;
        try {
            const qr = new QRCodeStyling({
                ...options,
                width: style.size * exportOpts.scale,
                height: style.size * exportOpts.scale,
            });

            if (format === "svg") {
                const blob = (await qr.getRawData("svg")) as Blob;
                if (!blob) throw new Error("SVG export failed");
                if (toClipboard) {
                    await copyBlob(blob, mimeFor("svg"));
                    toast.push({ title: lang === "es" ? "SVG copiado" : "SVG copied", kind: "success" });
                } else {
                    downloadBlob(blob, smartFilename(payload.type, "svg"));
                }
                return;
            }

            // For webp we export png and convert
            const png = (await qr.getRawData("png")) as Blob;
            if (!png) throw new Error("PNG export failed");

            const out = format === "webp" ? await pngToWebp(png) : png;
            const fmt = format === "webp" ? "webp" : "png";

            if (toClipboard) {
                await copyBlob(out, mimeFor(format));
                toast.push({ title: lang === "es" ? "Copiado" : "Copied", kind: "success" });
            } else {
                downloadBlob(out, smartFilename(payload.type, fmt));
            }
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : undefined;
            toast.push({ title: lang === "es" ? "Error exportando" : "Export error", message, kind: "error" });
        } finally {
            working.current = false;
        }
    };

    return (
        <>
            <Button onClick={() => run("png", false)} variant="primary">
                PNG
            </Button>
            <Button onClick={() => run("svg", false)}>
                SVG
            </Button>
            <Button onClick={() => run("webp", false)}>
                WEBP
            </Button>
            <Button onClick={() => run(exportOpts.format, true)} variant="subtle">
                {lang === "es" ? "Copiar" : "Copy"}
            </Button>
        </>
    );
}
