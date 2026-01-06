"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Dropdown, Field, Input, Modal } from "@/components/ui";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { formatDateTime } from "@/lib/utils/date";
import type { QrType } from "@/types/qr";
import styles from "./HistoryView.module.scss";

const typeItems: Array<{ value: "all" | QrType; label: string }> = [
    { value: "all", label: "All" },
    { value: "text", label: "Text" },
    { value: "url", label: "URL" },
    { value: "wifi", label: "WiFi" },
    { value: "email", label: "Email" },
    { value: "sms", label: "SMS" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "vcard", label: "vCard" },
];

export function HistoryView() {
    const router = useRouter();
    const lang = useQrStudioStore((s) => s.lang);
    const items = useQrStudioStore((s) => s.history.items);
    const loadToEditor = useQrStudioStore((s) => s.history.loadToEditor);
    const remove = useQrStudioStore((s) => s.history.remove);
    const toggleFavorite = useQrStudioStore((s) => s.history.toggleFavorite);

    const [q, setQ] = useState("");
    const [type, setType] = useState<"all" | QrType>("all");
    const [onlyFav, setOnlyFav] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const filtered = useMemo(() => {
        const term = q.trim().toLowerCase();
        return items
            .filter((x) => (onlyFav ? x.favorite : true))
            .filter((x) => (type === "all" ? true : x.payload.type === type))
            .filter((x) => (term ? `${x.name} ${x.payload.type}`.toLowerCase().includes(term) : true));
    }, [items, onlyFav, q, type]);

    return (
        <div className={styles.wrap}>
            <div className={styles.controls}>
                <Field label={lang === "es" ? "Buscar" : "Search"}>
                    <Input value={q} onChange={(e) => setQ(e.currentTarget.value)} placeholder={lang === "es" ? "Nombre o tipo" : "Name or type"} />
                </Field>

                <Dropdown label={lang === "es" ? "Tipo" : "Type"} value={type} onChange={(e) => setType(e.currentTarget.value as "all" | QrType)}>
                    {typeItems.map((t) => (
                        <option key={t.value} value={t.value}>
                            {t.label}
                        </option>
                    ))}
                </Dropdown>

                <Field label={lang === "es" ? "Favoritos" : "Favorites"}>
                    <label style={{ display: "flex", alignItems: "center", gap: 8, height: 42, color: "var(--muted)", fontSize: 12 }}>
                        <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.currentTarget.checked)} />
                        {lang === "es" ? "Solo favoritos" : "Only favorites"}
                    </label>
                </Field>
            </div>

            {filtered.length === 0 ? (
                <div className={styles.empty}>{lang === "es" ? "No hay QRs guardados" : "No saved QRs"}</div>
            ) : (
                <div className={styles.list}>
                    {filtered.map((x) => (
                        <div key={x.id} className={styles.card}>
                            <div className={styles.row}>
                                <div>
                                    <div className={styles.name}>{x.name}</div>
                                    <div className={styles.meta}>
                                        {x.payload.type.toUpperCase()} · {formatDateTime(x.createdAt, lang)}
                                    </div>
                                </div>
                                <div className={styles.actions}>
                                    <Button
                                        onClick={() => {
                                            toggleFavorite(x.id);
                                        }}
                                    >
                                        {x.favorite ? (lang === "es" ? "★ Favorito" : "★ Favorite") : (lang === "es" ? "☆ Fav" : "☆ Fav")}
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={() => {
                                            loadToEditor(x.id);
                                            router.push("/editor");
                                        }}
                                    >
                                        {lang === "es" ? "Abrir" : "Open"}
                                    </Button>
                                    <Button variant="danger" onClick={() => setDeleteId(x.id)}>
                                        {lang === "es" ? "Eliminar" : "Delete"}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal
                open={Boolean(deleteId)}
                title={lang === "es" ? "Eliminar QR" : "Delete QR"}
                onClose={() => setDeleteId(null)}
                footer={
                    <>
                        <Button onClick={() => setDeleteId(null)}>{lang === "es" ? "Cancelar" : "Cancel"}</Button>
                        <Button
                            variant="danger"
                            onClick={() => {
                                if (deleteId) remove(deleteId);
                                setDeleteId(null);
                            }}
                        >
                            {lang === "es" ? "Eliminar" : "Delete"}
                        </Button>
                    </>
                }
            >
                {lang === "es" ? "Esto eliminará el QR del historial local." : "This will remove the QR from local history."}
            </Modal>
        </div>
    );
}
