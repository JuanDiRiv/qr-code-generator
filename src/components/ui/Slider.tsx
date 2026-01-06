"use client";

import styles from "./Slider.module.scss";

export function Slider({
    label,
    valueLabel,
    ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    valueLabel?: string;
}) {
    return (
        <div className={styles.root}>
            {(label || valueLabel) && (
                <div className={styles.row}>
                    <div className={styles.label}>{label}</div>
                    <div className={styles.value}>{valueLabel}</div>
                </div>
            )}
            <input className={styles.input} type="range" {...props} />
        </div>
    );
}
