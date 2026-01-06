"use client";

import { useId } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Tabs.module.scss";

export type TabItem<T extends string> = {
    value: T;
    label: string;
};

export function Tabs<T extends string>({
    items,
    value,
    onChange,
    children,
    className,
}: {
    items: Array<TabItem<T>>;
    value: T;
    onChange: (value: T) => void;
    children: React.ReactNode;
    className?: string;
}) {
    const baseId = useId();

    return (
        <div className={cn(styles.tabs, className)}>
            <div className={styles.list} role="tablist" aria-label="Tabs">
                {items.map((item) => {
                    const isActive = item.value === value;
                    return (
                        <button
                            key={item.value}
                            role="tab"
                            id={`${baseId}-${item.value}`}
                            aria-selected={isActive}
                            aria-controls={`${baseId}-${item.value}-panel`}
                            tabIndex={isActive ? 0 : -1}
                            className={cn(styles.tab, isActive && styles.active)}
                            onClick={() => onChange(item.value)}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </div>
            <div className={styles.panel} role="tabpanel" id={`${baseId}-${value}-panel`} aria-labelledby={`${baseId}-${value}`}>
                {children}
            </div>
        </div>
    );
}
