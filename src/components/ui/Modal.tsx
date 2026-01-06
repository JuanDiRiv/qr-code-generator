"use client";

import { useEffect, useRef } from "react";
import styles from "./Modal.module.scss";

export function Modal({
    open,
    title,
    onClose,
    children,
    footer,
}: {
    open: boolean;
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
}) {
    const dialogRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", onKeyDown);
        const previousActive = document.activeElement as HTMLElement | null;
        requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")?.focus());

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            previousActive?.focus?.();
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className={styles.backdrop} role="presentation" onMouseDown={onClose}>
            <div
                ref={dialogRef}
                className={styles.dialog}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onMouseDown={(e) => e.stopPropagation()}
            >
                <div className={styles.header}>
                    <div className={styles.title}>{title}</div>
                </div>
                <div className={styles.body}>{children}</div>
                {footer ? <div className={styles.footer}>{footer}</div> : null}
            </div>
        </div>
    );
}
