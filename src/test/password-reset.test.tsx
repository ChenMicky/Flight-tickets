import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { authLinkError, passwordResetRedirect } from "@/lib/auth";

const auth = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      getUser: () => Promise.resolve({ data: { user: auth.user }, error: null }),
      resetPasswordForEmail: auth.resetPasswordForEmail,
      updateUser: auth.updateUser,
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: { display_name: "Ada" }, error: null }),
        }),
      }),
    }),
  },
}));

import { routes } from "@/router";

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

describe("password reset helpers", () => {
  it("builds the reset redirect URL", () => {
    expect(passwordResetRedirect("https://example.com")).toBe("https://example.com/reset-password");
  });
  it("reads Supabase link errors from the hash or query", () => {
    expect(authLinkError("#error=access_denied&error_code=otp_expired")).toBe("otp_expired");
    expect(authLinkError("", "?error=access_denied")).toBe("access_denied");
    expect(authLinkError("#access_token=abc&type=recovery")).toBeNull();
  });
});

describe("forgot password flow", () => {
  beforeEach(() => {
    auth.user = null;
    auth.resetPasswordForEmail.mockReset().mockResolvedValue({ data: {}, error: null });
    auth.updateUser.mockReset().mockResolvedValue({ data: {}, error: null });
  });

  it("links to forgot password from the sign-in page", async () => {
    renderAt("/sign-in");
    expect(await screen.findByRole("link", { name: "忘記密碼？" })).toHaveAttribute(
      "href",
      "/forgot-password",
    );
  });

  it("sends a reset email that returns to /reset-password", async () => {
    renderAt("/forgot-password");
    fireEvent.change(await screen.findByLabelText("Email"), {
      target: { value: " ada@example.com " },
    });
    fireEvent.click(screen.getByRole("button", { name: "寄送重設密碼信" }));
    expect(await screen.findByRole("status")).toHaveTextContent("ada@example.com");
    expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("ada@example.com", {
      redirectTo: `${window.location.origin}/reset-password`,
    });
  });

  it("asks for a new link when there is no recovery session", async () => {
    renderAt("/reset-password");
    expect(await screen.findByRole("link", { name: "重新寄送重設信" })).toHaveAttribute(
      "href",
      "/forgot-password",
    );
  });

  it("rejects mismatched passwords, then updates and opens the app", async () => {
    auth.user = { id: "u1", email: "ada@example.com" };
    renderAt("/reset-password");
    fireEvent.change(await screen.findByLabelText("新密碼"), {
      target: { value: "new-password-1" },
    });
    fireEvent.change(screen.getByLabelText("確認新密碼"), { target: { value: "different-1" } });
    fireEvent.click(screen.getByRole("button", { name: "更新密碼" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("兩次輸入的密碼不一致");
    expect(auth.updateUser).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("確認新密碼"), { target: { value: "new-password-1" } });
    fireEvent.click(screen.getByRole("button", { name: "更新密碼" }));
    expect(await screen.findByRole("heading", { name: "你好，Ada" })).toBeInTheDocument();
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "new-password-1" });
  });
});
