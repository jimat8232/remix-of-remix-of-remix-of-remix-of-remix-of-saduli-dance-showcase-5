import { createHash, timingSafeEqual } from "node:crypto";

export function cocokkanKataSandi(input: string, expected: string): boolean {
  return timingSafeEqual(
    createHash("sha256").update(input, "utf8").digest(),
    createHash("sha256").update(expected, "utf8").digest(),
  );
}