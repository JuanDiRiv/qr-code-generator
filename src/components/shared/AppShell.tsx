"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { Settings, History, Printer, QrCode } from "lucide-react";
import { useQrStudioStore } from "@/modules/qr-editor/store";
import { t } from "@/lib/utils/i18n";
import styles from "./AppShell.module.scss";

const navItems = [
    { href: "/editor", key: "editor", Icon: QrCode },
    { href: "/history", key: "history", Icon: History },
    { href: "/print", key: "print", Icon: Printer },
    { href: "/settings", key: "settings", Icon: Settings },
] as const;

export function AppShell({
    title,
    right,
    children,
}: {
    title: string;
    right?: React.ReactNode;
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const lang = useQrStudioStore((s) => s.lang);

    return (
        <div className={styles.shell}>
            <aside className={styles.sidebar} aria-label="Primary">
                <div className={styles.brand}>
                    <div className={styles.title}>QR Studio</div>
                    <div className={styles.subtitle}>Dark-only · Local-first</div>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => {
                        const active = pathname?.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                className={cn(styles.link, active && styles.active)}
                                href={item.href}
                            >
                                <item.Icon size={16} aria-hidden="true" />
                                <span>{t(lang, item.key)}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className={styles.footer}>Local-first · No backend required</div>
            </aside>

            <section className={styles.main}>
                <header className={styles.topbar}>
                    <div className={styles.topTitle}>{title}</div>
                    <div>{right}</div>
                </header>
                <div className={styles.content}>{children}</div>
            </section>
        </div>
    );
}
