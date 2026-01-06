import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(3)
  .regex(/^[0-9+()\-\s]+$/i, "Invalid phone");

export const QrTextSchema = z.object({
  type: z.literal("text"),
  text: z.string().trim().min(1),
});

export const QrUrlSchema = z.object({
  type: z.literal("url"),
  url: z.string().trim().min(1),
});

export const QrWifiSchema = z.object({
  type: z.literal("wifi"),
  ssid: z.string().trim().min(1),
  password: z.string().trim().optional().default(""),
  security: z.enum(["WPA", "WEP", "nopass"]),
  hidden: z.boolean().optional().default(false),
});

export const QrEmailSchema = z.object({
  type: z.literal("email"),
  to: z.string().trim().email("Invalid email"),
  subject: z.string().trim().optional().default(""),
  body: z.string().trim().optional().default(""),
});

export const QrSmsSchema = z.object({
  type: z.literal("sms"),
  phone,
  message: z.string().trim().optional().default(""),
});

export const QrWhatsAppSchema = z.object({
  type: z.literal("whatsapp"),
  phone,
  message: z.string().trim().optional().default(""),
});

export const QrVCardSchema = z.object({
  type: z.literal("vcard"),
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().optional().default(""),
  phone: phone.optional().default(""),
  email: z.string().trim().email("Invalid email").optional().default(""),
  website: z.string().trim().optional().default(""),
});

export const AnyPayloadSchema = z.discriminatedUnion("type", [
  QrTextSchema,
  QrUrlSchema,
  QrWifiSchema,
  QrEmailSchema,
  QrSmsSchema,
  QrWhatsAppSchema,
  QrVCardSchema,
]);
