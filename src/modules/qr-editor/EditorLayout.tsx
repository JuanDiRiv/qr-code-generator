"use client";

import { QrPreview } from "@/modules/qr-preview/QrPreview";
import { QrEditorPanel } from "./QrEditorPanel";
import { QrConfigPanel } from "./QrConfigPanel";
import styles from "./EditorLayout.module.scss";

export function EditorLayout() {
    return (
        <div className={styles.grid}>
            <div className={styles.left}>
                <QrEditorPanel />
            </div>
            <div className={styles.center}>
                <QrPreview />
            </div>
            <div className={styles.right}>
                <QrConfigPanel />
            </div>
        </div>
    );
}
