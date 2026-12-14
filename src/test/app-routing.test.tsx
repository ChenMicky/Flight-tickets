import { render, screen } from "@testing-library/react";
import { createMemoryRouter, matchRoutes, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

const auth = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      getUser: () => Promise.resolve({ data: { user: auth.user }, error: null }),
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

describe("App routing", () => {
  beforeEach(() => {
    auth.user = null;
  });

  it.each(["/", "/app", "/sign-in", "/sign-up", "/forgot-password", "/reset-password"])(
    "matches a page for %s",
    (path) => {
      const matches = matchRoutes(routes, path);
      expect(matches?.at(-1)?.route.path).toBe(path);
    },
  );

  it("shows the sign-in form at /sign-in", async () => {
    renderAt("/sign-in");
    expect(await screen.findByRole("heading", { name: "登入你的帳戶" })).toBeInTheDocument();
  });

  it("shows the sign-up form at /sign-up", async () => {
    renderAt("/sign-up");
    expect(await screen.findByRole("heading", { name: "建立新帳戶" })).toBeInTheDocument();
  });

  it("sends signed-out visitors from /app to sign in", async () => {
    renderAt("/app");
    expect(await screen.findByRole("heading", { name: "登入你的帳戶" })).toBeInTheDocument();
  });

  it("shows the dashboard at /app for a signed-in user", async () => {
    auth.user = { id: "u1", email: "ada@example.com" };
    renderAt("/app");
    expect(await screen.findByRole("heading", { name: "你好，Ada" })).toBeInTheDocument();
  });

  it("renders the not-found page for unknown paths", async () => {
    renderAt("/nope");
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});
