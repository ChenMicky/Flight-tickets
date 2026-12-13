import { describe, expect, it, vi } from "vitest";

const getUser = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getUser } } }));
import { getVerifiedUser, needsEmailConfirmation } from "@/lib/auth";

describe("Account access", () => {
  it("returns no user for signed-out visitors", async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: null });
    expect(await getVerifiedUser()).toBeNull();
  });
  it("allows a verified signed-in user", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "verified-user" } }, error: null });
    expect(await getVerifiedUser()).toEqual({ id: "verified-user" });
  });
  it("rejects an invalid session even if user data exists", async () => {
    getUser.mockResolvedValue({
      data: { user: { id: "stale-user" } },
      error: { message: "expired" },
    });
    expect(await getVerifiedUser()).toBeNull();
  });
  it("does not treat signup without a session as signed in", () => {
    expect(needsEmailConfirmation(null)).toBe(true);
    expect(needsEmailConfirmation({ access_token: "token" })).toBe(false);
  });
});
