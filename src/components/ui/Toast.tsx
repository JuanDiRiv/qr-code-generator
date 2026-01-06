"use client";

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils/cn";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import styles from "./Toast.module.scss";

type ToastKind = "default" | "success" | "error";

type ToastItem = {
    id: string;
    title: string;
    message?: string;
    kind: ToastKind;
};

type ToastApi = {
    push: (toast: Omit<ToastItem, "id">) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within ToastProvider");
    return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<ToastItem[]>([]);
    const counter = useRef(0);
    const lang = useQrStudioStore((s) => s.lang);

    const remove = useCallback((id: string) => {
        setItems((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const api = useMemo<ToastApi>(() => {
        return {
            push: (toast) => {
                const id = `t_${Date.now()}_${counter.current++}`;
                setItems((prev) => [{ id, ...toast }, ...prev].slice(0, 4));
                window.setTimeout(() => remove(id), 3500);
            },
        };
    }, [remove]);

    return (
        <ToastContext.Provider value={api}>
            {children}
            <div className={styles.stack} aria-live="polite" aria-relevant="additions">
                {items.map((t) => (
                    <div key={t.id} className={cn(styles.toast, t.kind === "success" && styles.success, t.kind === "error" && styles.error)}>
                        <div className={styles.title}>{t.title}</div>
                        {t.message ? <div className={styles.message}>{t.message}</div> : null}
                        <div className={styles.row}>
                            <button className={styles.close} onClick={() => remove(t.id)}>
                                {lang === "es" ? "Cerrar" : "Close"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
