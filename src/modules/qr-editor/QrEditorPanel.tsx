"use client";

import { useMemo, useState } from "react";
import { Button, Dropdown, Field, Input, Textarea } from "@/components/ui";
import { useQrStudioStore } from "./store";
import type { QrPayload, QrType, WifiSecurity } from "@/types/qr";
import { validatePayload } from "@/lib/validation/qrValidation";
import { useToast } from "@/components/ui";
import styles from "./QrEditorPanel.module.scss";

const typeOptions: Array<{ value: QrType; label: string }> = [
    { value: "text", label: "Text" },
    { value: "url", label: "URL" },
    { value: "wifi", label: "WiFi" },
    { value: "email", label: "Email" },
    { value: "sms", label: "SMS" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "vcard", label: "vCard" },
];

function emptyPayload(type: QrType): QrPayload {
    switch (type) {
        case "text":
            return { type, text: "" };
        case "url":
            return { type, url: "" };
        case "wifi":
            return { type, ssid: "", password: "", security: "WPA", hidden: false };
        case "email":
            return { type, to: "", subject: "", body: "" };
        case "sms":
            return { type, phone: "", message: "" };
        case "whatsapp":
            return { type, phone: "", message: "" };
        case "vcard":
            return { type, firstName: "", lastName: "", phone: "", email: "", website: "" };
    }
}

export function QrEditorPanel() {
    const payload = useQrStudioStore((s) => s.payload);
    const setPayload = useQrStudioStore((s) => s.setPayload);
    const lang = useQrStudioStore((s) => s.lang);
    const addToHistory = useQrStudioStore((s) => s.history.addFromEditor);
    const style = useQrStudioStore((s) => s.style);
    const exportOpts = useQrStudioStore((s) => s.export);
    const toast = useToast();

    const [name, setName] = useState("My QR");

    const validation = useMemo(() => validatePayload(payload), [payload]);
    const errors = validation.ok ? {} : validation.fieldErrors;

    const onSave = () => {
        const validated = validatePayload(payload);
        if (!validated.ok) {
            toast.push({ title: lang === "es" ? "Revisa el formulario" : "Check the form", kind: "error" });
            return;
        }

        addToHistory(name, { payload: validated.value, style, export: exportOpts });
        toast.push({ title: lang === "es" ? "Guardado" : "Saved", kind: "success" });
    };

    return (
        <div className={styles.wrap}>
            <div className={styles.section}>
                <div className={styles.h}>
                    <div>
                        <div className={styles.title}>{lang === "es" ? "Contenido" : "Content"}</div>
                        <div className={styles.sub}>{lang === "es" ? "Tipo y datos" : "Type and data"}</div>
                    </div>
                    <div className={styles.badge}>{payload.type.toUpperCase()}</div>
                </div>

                <Dropdown
                    label={lang === "es" ? "Tipo de QR" : "QR type"}
                    value={payload.type}
                    onChange={(e) => setPayload(emptyPayload(e.currentTarget.value as QrType))}
                >
                    {typeOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </Dropdown>

                {payload.type === "text" ? (
                    <Field label="Text" error={errors["text"]}>
                        <Textarea value={payload.text} onChange={(e) => setPayload({ type: "text", text: e.currentTarget.value })} />
                    </Field>
                ) : null}

                {payload.type === "url" ? (
                    <Field label="URL" error={errors["url"]} hint="https://example.com">
                        <Input value={payload.url} onChange={(e) => setPayload({ type: "url", url: e.currentTarget.value })} />
                    </Field>
                ) : null}

                {payload.type === "wifi" ? (
                    <>
                        <Field label="SSID" error={errors["ssid"]}>
                            <Input value={payload.ssid} onChange={(e) => setPayload({ ...payload, ssid: e.currentTarget.value })} />
                        </Field>
                        <div className={styles.row}>
                            <Field label={lang === "es" ? "Seguridad" : "Security"}>
                                <select
                                    value={payload.security}
                                    onChange={(e) => setPayload({ ...payload, security: e.currentTarget.value as WifiSecurity })}
                                    style={{ height: 42, borderRadius: 12, border: "1px solid var(--border)", background: "var(--panel)", color: "var(--text)", padding: "0 10px" }}
                                >
                                    <option value="WPA">WPA/WPA2</option>
                                    <option value="WEP">WEP</option>
                                    <option value="nopass">No password</option>
                                </select>
                            </Field>
                            <Field label={lang === "es" ? "Oculta" : "Hidden"}>
                                <label className={styles.inline}>
                                    <input
                                        type="checkbox"
                                        checked={Boolean(payload.hidden)}
                                        onChange={(e) => setPayload({ ...payload, hidden: e.currentTarget.checked })}
                                    />
                                    <span style={{ fontSize: 12, color: "var(--muted)" }}>
                                        {lang === "es" ? "Red oculta" : "Hidden network"}
                                    </span>
                                </label>
                            </Field>
                        </div>
                        <Field label={lang === "es" ? "Password" : "Password"}>
                            <Input
                                type="password"
                                value={payload.password}
                                onChange={(e) => setPayload({ ...payload, password: e.currentTarget.value })}
                            />
                        </Field>
                    </>
                ) : null}

                {payload.type === "email" ? (
                    <>
                        <Field label="To" error={errors["to"]}>
                            <Input value={payload.to} onChange={(e) => setPayload({ ...payload, to: e.currentTarget.value })} />
                        </Field>
                        <Field label="Subject">
                            <Input value={payload.subject || ""} onChange={(e) => setPayload({ ...payload, subject: e.currentTarget.value })} />
                        </Field>
                        <Field label="Body">
                            <Textarea value={payload.body || ""} onChange={(e) => setPayload({ ...payload, body: e.currentTarget.value })} />
                        </Field>
                    </>
                ) : null}

                {payload.type === "sms" ? (
                    <>
                        <Field label={lang === "es" ? "Teléfono" : "Phone"} error={errors["phone"]}>
                            <Input value={payload.phone} onChange={(e) => setPayload({ ...payload, phone: e.currentTarget.value })} />
                        </Field>
                        <Field label={lang === "es" ? "Mensaje" : "Message"}>
                            <Textarea value={payload.message || ""} onChange={(e) => setPayload({ ...payload, message: e.currentTarget.value })} />
                        </Field>
                    </>
                ) : null}

                {payload.type === "whatsapp" ? (
                    <>
                        <Field label={lang === "es" ? "Teléfono" : "Phone"} error={errors["phone"]} hint="E.164 recommended">
                            <Input value={payload.phone} onChange={(e) => setPayload({ ...payload, phone: e.currentTarget.value })} />
                        </Field>
                        <Field label={lang === "es" ? "Mensaje" : "Message"}>
                            <Textarea value={payload.message || ""} onChange={(e) => setPayload({ ...payload, message: e.currentTarget.value })} />
                        </Field>
                    </>
                ) : null}

                {payload.type === "vcard" ? (
                    <>
                        <div className={styles.row}>
                            <Field label={lang === "es" ? "Nombre" : "First name"} error={errors["firstName"]}>
                                <Input value={payload.firstName} onChange={(e) => setPayload({ ...payload, firstName: e.currentTarget.value })} />
                            </Field>
                            <Field label={lang === "es" ? "Apellidos" : "Last name"}>
                                <Input value={payload.lastName || ""} onChange={(e) => setPayload({ ...payload, lastName: e.currentTarget.value })} />
                            </Field>
                        </div>
                        <Field label={lang === "es" ? "Teléfono" : "Phone"} error={errors["phone"]}>
                            <Input value={payload.phone || ""} onChange={(e) => setPayload({ ...payload, phone: e.currentTarget.value })} />
                        </Field>
                        <Field label="Email" error={errors["email"]}>
                            <Input value={payload.email || ""} onChange={(e) => setPayload({ ...payload, email: e.currentTarget.value })} />
                        </Field>
                        <Field label={lang === "es" ? "Web" : "Website"} error={errors["website"]} hint="https://">
                            <Input value={payload.website || ""} onChange={(e) => setPayload({ ...payload, website: e.currentTarget.value })} />
                        </Field>
                    </>
                ) : null}
            </div>

            <div className={styles.section}>
                <div className={styles.h}>
                    <div>
                        <div className={styles.title}>{lang === "es" ? "Guardar" : "Save"}</div>
                        <div className={styles.sub}>{lang === "es" ? "Historial local" : "Local history"}</div>
                    </div>
                </div>

                <Field label={lang === "es" ? "Nombre" : "Name"}>
                    <Input value={name} onChange={(e) => setName(e.currentTarget.value)} />
                </Field>

                <Button variant="primary" onClick={onSave}>
                    {lang === "es" ? "Guardar en historial" : "Save to history"}
                </Button>
            </div>
        </div>
    );
}
