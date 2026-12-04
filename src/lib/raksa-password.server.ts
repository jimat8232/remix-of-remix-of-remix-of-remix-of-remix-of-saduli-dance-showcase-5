import { createHash, timingSafeEqual } from "node:crypto";

export function cocokkanKataSandi(input: string, expected: string): boolean {
  return timingSafeEqual(
    createHash("sha256").update(input, "utf8").digest(),
    createHash("sha256").update(expected, "utf8").digest(),
  );
}

// The session library rejects signing keys shorter than 32 characters, so the
// stored secret is always expanded into a fixed 64-character hex key.
export function kunciSesi(raw: string): string {
  return createHash("sha256").update(raw, "utf8").digest("hex");
}