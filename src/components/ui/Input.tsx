"use client";

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Input.module.scss";

export function Field({
    label,
    hint,
    error,
    children,
    className,
}: {
    label?: string;
    hint?: string;
    error?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn(styles.field, className)}>
            {label ? <div className={styles.label}>{label}</div> : null}
            {children}
            {error ? <div className={styles.error}>{error}</div> : hint ? <div className={styles.hint}>{hint}</div> : null}
        </div>
    );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }>(
    function Input({ className, ...props }, ref) {
        return <input ref={ref} className={cn(styles.input, className)} {...props} />;
    },
);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
    function Textarea({ className, ...props }, ref) {
        return <textarea ref={ref} className={cn(styles.textarea, className)} {...props} />;
    },
);

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
    function Select({ className, ...props }, ref) {
        return <select ref={ref} className={cn(styles.select, className)} {...props} />;
    },
);
