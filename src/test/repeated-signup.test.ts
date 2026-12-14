import { describe, expect, it } from "vitest";
import { isRepeatedSignup } from "@/lib/auth";

describe("isRepeatedSignup", () => {
  it("flags a sign-up for an email that already exists", () => {
    expect(isRepeatedSignup({ identities: [] })).toBe(true);
  });
  it("accepts a new sign-up", () => {
    expect(isRepeatedSignup({ identities: [{ provider: "email" }] })).toBe(false);
    expect(isRepeatedSignup(null)).toBe(false);
  });
});
