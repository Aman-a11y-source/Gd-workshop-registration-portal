import { z } from "zod";
import { EXPERIENCE_LEVELS, STUDY_YEARS } from "@/lib/constants";

/**
 * Normalize Indian 10-digit mobile number or E.164 phone number to strict E.164.
 * Defaults bare 10-digit Indian numbers (starting 6-9) to +91.
 */
export function normalizePhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-().]/g, "");
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  if (/^\+91[6-9]\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^91[6-9]\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function formatPhoneDisplay(phone: string): string {
  const match = /^\+91(\d{5})(\d{5})$/.exec(phone);
  if (match) {
    return `+91 ${match[1]} ${match[2]}`;
  }
  return phone;
}

const phoneSchema = z
  .string()
  .trim()
  .transform((val, ctx) => {
    const normalized = normalizePhone(val);
    if (!normalized) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid 10-digit Indian mobile number.",
      });
      return z.NEVER;
    }
    return normalized;
  });

const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters.")
  .max(128, "Password must be 128 characters or fewer.");

const profileFields = {
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Full name must be 80 characters or fewer.")
    .regex(/^[A-Za-z][A-Za-z .'-]*$/, "Please use letters and spaces only."),
  department: z
    .string()
    .trim()
    .min(2, "Please enter or select your department.")
    .max(80, "Department must be 80 characters or fewer."),
  year: z.enum(STUDY_YEARS, {
    message: "Please select your year of study.",
  }),
  rollNumber: z
    .string()
    .trim()
    .max(24, "Roll number must be 24 characters or fewer.")
    .transform((val) => val.toUpperCase())
    .optional()
    .or(z.literal("")),
  experience: z.enum(EXPERIENCE_LEVELS, {
    message: "Please select your design experience.",
  }),
  bringLaptop: z.boolean().default(false),
  consentContact: z.literal(true, {
    message: "Please confirm your details are correct so we can contact you.",
  }),
};

/**
 * Full registration payload (phone + password + profile).
 * Note: college and email fields are intentionally excluded.
 */
export const registerSchema = z
  .object({
    phone: phoneSchema,
    password: passwordSchema,
    ...profileFields,
  })
  .strict();

export const loginSchema = z
  .object({
    phone: phoneSchema,
    password: z.string().min(1, "Enter your password.").max(128),
  })
  .strict();

export const registrationSchema = z.object(profileFields).strict();

export type RegistrationInput = z.infer<typeof registrationSchema>;

export const adminLoginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(3, "Enter your superuser phone number or ID.")
    .max(64),
  password: z.string().min(1, "Enter your superuser password.").max(128),
});

/**
 * Neutralize spreadsheet formula injection and properly quote RFC-4180 CSV cells.
 */
export function csvCell(value: unknown): string {
  let str = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Escape user search input before using it in a MongoDB RegExp.
 */
export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
