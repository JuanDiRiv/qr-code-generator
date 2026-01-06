"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shared/AppShell";
import { EditorLayout } from "@/modules/qr-editor/EditorLayout";
import { deserializeEditorState } from "@/lib/qr/share";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { t } from "@/lib/utils/i18n";

export function EditorPageClient({
    searchParams,
}: {
    searchParams: Record<string, string | string[] | undefined>;
}) {
    const router = useRouter();
    const hydratedRef = useRef(false);

    const lang = useQrStudioStore((s) => s.lang);
    const setLang = useQrStudioStore((s) => s.setLang);
    const setPayload = useQrStudioStore((s) => s.setPayload);
    const setStyle = useQrStudioStore((s) => s.setStyle);
    const setExport = useQrStudioStore((s) => s.setExport);

    useEffect(() => {
        if (hydratedRef.current) return;
        hydratedRef.current = true;

        const c = Array.isArray(searchParams.c) ? searchParams.c[0] : searchParams.c;
        const qsLang = Array.isArray(searchParams.lang) ? searchParams.lang[0] : searchParams.lang;

        if (qsLang === "es" || qsLang === "en") setLang(qsLang);

        if (c) {
            const decoded = deserializeEditorState(c);
            if (decoded) {
                setPayload(decoded.payload);
                setStyle(decoded.style);
                setExport(decoded.export);
            }
            // Clean URL after applying state
            router.replace("/editor");
        }
    }, [router, searchParams, setExport, setLang, setPayload, setStyle]);

    return (
        <AppShell title={t(lang, "editor")}>
            <EditorLayout />
        </AppShell>
    );
}
