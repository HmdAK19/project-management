import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const OUTPUT_URL = new URL("../public/config.json", import.meta.url);

const normalizeApiBaseUrl = (rawValue) => {
  const value = rawValue?.trim();
  if (!value) {
    throw new Error("API_BASE_URL is required for a deployment build.");
  }

  const isRootRelative = value.startsWith("/") && !value.startsWith("//");
  if (!isRootRelative) {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error(
        "API_BASE_URL must be an absolute HTTP(S) URL or a root-relative path.",
      );
    }

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("API_BASE_URL must use the HTTP or HTTPS protocol.");
    }

    if (url.username || url.password || url.search || url.hash) {
      throw new Error(
        "API_BASE_URL cannot contain credentials, query parameters, or a fragment.",
      );
    }
  }

  return value === "/" ? value : value.replace(/\/+$/, "");
};

const runtimeConfigSchema = {
  apiBaseUrl: {
    environmentVariable: "API_BASE_URL",
    parse: normalizeApiBaseUrl,
  },
};

export const createRuntimeConfig = (environment = process.env) =>
  Object.fromEntries(
    Object.entries(runtimeConfigSchema).map(
      ([key, { environmentVariable, parse }]) => [
        key,
        parse(environment[environmentVariable]),
      ],
    ),
  );

export const writeRuntimeConfig = async (environment = process.env) => {
  const config = createRuntimeConfig(environment);
  await mkdir(new URL("../public/", import.meta.url), { recursive: true });
  await writeFile(OUTPUT_URL, `${JSON.stringify(config, null, 2)}\n`, "utf8");
};

const isEntrypoint =
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isEntrypoint) {
  try {
    await writeRuntimeConfig();
    console.info("Runtime configuration generated successfully.");
  } catch (error) {
    console.error(
      error instanceof Error
        ? `Runtime configuration generation failed: ${error.message}`
        : "Runtime configuration generation failed.",
    );
    process.exitCode = 1;
  }
}
