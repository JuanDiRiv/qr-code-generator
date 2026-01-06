"use client";

import { AppShell } from "@/components/shared/AppShell";
import { PrintLayout } from "@/modules/qr-print/PrintLayout";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { t } from "@/lib/utils/i18n";

export default function PrintPage() {
    const lang = useQrStudioStore((s) => s.lang);
    return (
        <AppShell title={t(lang, "print")}>
            <PrintLayout />
        </AppShell>
    );
}
