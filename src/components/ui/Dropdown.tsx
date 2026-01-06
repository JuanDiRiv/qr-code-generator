"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Dropdown.module.scss";

export const Dropdown = forwardRef<
    HTMLSelectElement,
    React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }
>(function Dropdown({ className, label, children, ...props }, ref) {
    return (
        <div className={styles.wrap}>
            {label ? <div className={styles.label}>{label}</div> : null}
            <select ref={ref} className={cn(styles.select, className)} {...props}>
                {children}
            </select>
        </div>
    );
});
