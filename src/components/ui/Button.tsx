"use client";

import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./Button.module.scss";

type Variant = "default" | "primary" | "danger" | "subtle";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    iconOnly?: boolean;
};

export function Button({
    className,
    variant = "default",
    iconOnly,
    type = "button",
    ...props
}: Props) {
    return (
        <button
            type={type}
            className={cn(
                styles.button,
                variant === "primary" && styles.primary,
                variant === "danger" && styles.danger,
                variant === "subtle" && styles.subtle,
                iconOnly && styles.iconOnly,
                className,
            )}
            {...props}
        />
    );
}
