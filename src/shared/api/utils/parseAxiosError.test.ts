import { describe, expect, it } from "vitest";
import { API_ERROR_TYPE } from "@shared/api/constants";
import { CLIENT_ERROR_CODES } from "@shared/api/errors";
import { parseAxiosError } from "./parseAxiosError";

describe("parseAxiosError", () => {
  it("normalizes a network error", () => {
    const result = parseAxiosError({ code: "ERR_NETWORK" });

    expect(result).toMatchObject({
      type: API_ERROR_TYPE.NETWORK,
      code: CLIENT_ERROR_CODES.NETWORK_ERROR,
      message: "Network error.",
    });
    expect(result.timestamp).toEqual(expect.any(String));
  });

  it.each(["ECONNABORTED", "ETIMEDOUT"])(
    "normalizes a %s timeout",
    (code) => {
      expect(parseAxiosError({ code })).toMatchObject({
        type: API_ERROR_TYPE.TIMEOUT,
        code: CLIENT_ERROR_CODES.REQUEST_TIMEOUT,
        message: "Request timed out.",
      });
    },
  );

  it("preserves structured backend validation details", () => {
    const error = {
      message: "Request failed",
      response: {
        status: 422,
        data: {
          error: {
            code: "INVALID_TITLE",
            message: "Title is invalid.",
            fields: [{ field: "title", code: "REQUIRED" }],
          },
        },
      },
    };

    expect(parseAxiosError(error)).toMatchObject({
      type: API_ERROR_TYPE.VALIDATION,
      code: "INVALID_TITLE",
      message: "Title is invalid.",
      status: 422,
      fields: [{ field: "title", code: "REQUIRED" }],
      originalError: error,
    });
  });

  it("returns an unknown error for non-object values", () => {
    expect(parseAxiosError(null)).toMatchObject({
      type: API_ERROR_TYPE.UNKNOWN,
      code: CLIENT_ERROR_CODES.UNKNOWN_ERROR,
      message: "Unexpected error occurred.",
    });
  });
});
