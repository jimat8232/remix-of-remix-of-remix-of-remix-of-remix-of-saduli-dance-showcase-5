import { describe, expect, it } from "vitest";
import { kunciSesi } from "./raksa-password.server";

describe("Raksa Bumi session key", () => {
  it("derives a signing key the session library accepts from a short secret", () => {
    const key = kunciSesi("abc");
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    expect(key.length).toBeGreaterThanOrEqual(32);
  });

  it("is stable for one secret and different for another", () => {
    expect(kunciSesi("abc")).toBe(kunciSesi("abc"));
    expect(kunciSesi("abcd")).not.toBe(kunciSesi("abc"));
  });
});
