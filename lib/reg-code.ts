import crypto from "crypto";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/**
 * Generate a human-readable, collision-resistant registration pass code,
 * e.g. "MNTC-GD-7K4M9". Ambiguous characters (0, O, 1, I) are omitted.
 */
export function generateRegCode(): string {
  const bytes = crypto.randomBytes(5);
  let suffix = "";
  for (let i = 0; i < 5; i++) {
    suffix += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return `MNTC-GD-${suffix}`;
}
