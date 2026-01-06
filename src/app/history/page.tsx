"use client";

import { AppShell } from "@/components/shared/AppShell";
import { HistoryView } from "@/modules/qr-history/HistoryView";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { t } from "@/lib/utils/i18n";

export default function HistoryPage() {
    const lang = useQrStudioStore((s) => s.lang);
    return (
        <AppShell title={t(lang, "history")}>
            <HistoryView />
        </AppShell>
    );
}
