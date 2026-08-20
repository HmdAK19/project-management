import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createRuntimeConfig } from "../generate-runtime-config.mjs";

describe("createRuntimeConfig", () => {
  it("creates config from an absolute API URL", () => {
    assert.deepEqual(
      createRuntimeConfig({ API_BASE_URL: " https://api.example.com/api/ " }),
      { apiBaseUrl: "https://api.example.com/api" },
    );
  });

  it("accepts a root-relative API path", () => {
    assert.deepEqual(createRuntimeConfig({ API_BASE_URL: "/api/" }), {
      apiBaseUrl: "/api",
    });
  });

  it("rejects a missing API URL", () => {
    assert.throws(() => createRuntimeConfig({}), /API_BASE_URL is required/);
  });

  it("rejects unsafe or malformed API URLs", () => {
    for (const API_BASE_URL of [
      "javascript:alert(1)",
      "//api.example.com/api",
      "https://user:pass@example.com/api",
      "https://api.example.com/api?tenant=1",
    ]) {
      assert.throws(() => createRuntimeConfig({ API_BASE_URL }));
    }
  });
});
