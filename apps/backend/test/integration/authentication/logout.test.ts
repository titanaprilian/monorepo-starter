import { describe, expect, it, beforeAll } from "vitest";
import { buildApp, request } from "../../utils/app";
import { registerUser } from "../../utils/auth";
import type { App } from "../../utils/app";

describe("POST /auth/logout", () => {
  let app: App;

  beforeAll(async () => {
    app = await buildApp();
  });

  it("logs out with a body token, returns success, and removes the refreshToken cookie", async () => {
    const user = await registerUser(app);

    const response = await request(app, {
      method: "POST",
      path: "/auth/logout",
      body: { refreshToken: user.refreshToken },
    });

    expect(response.status).toBe(200);

    const body = response.body as { data: { success: boolean } };
    expect(body.data.success).toBe(true);

    expect(response.cookies.refreshToken ?? "").toBe("");
  });

  it("logs out via the refreshToken cookie fallback, returns success, and removes the cookie", async () => {
    const user = await registerUser(app);

    const response = await request(app, {
      method: "POST",
      path: "/auth/logout",
      cookies: { refreshToken: user.refreshToken },
    });

    expect(response.status).toBe(200);

    const body = response.body as { data: { success: boolean } };
    expect(body.data.success).toBe(true);

    expect(response.cookies.refreshToken ?? "").toBe("");
  });

  it("returns 400 with INVALID_REGISTRATION_INPUT when no token is provided", async () => {
    const response = await request(app, {
      method: "POST",
      path: "/auth/logout",
    });

    expect(response.status).toBe(400);

    const body = response.body as { error: { code: string } };
    expect(body.error.code).toBe("INVALID_REGISTRATION_INPUT");
  });
});