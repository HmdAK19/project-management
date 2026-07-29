export const normalizeTaskLabels = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.filter((label): label is string => typeof label === "string");
  }

  if (typeof value !== "string" || !value.trim()) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (label): label is string => typeof label === "string",
      );
    }
  } catch {
    // Older records may contain comma-separated labels instead of JSON.
  }

  return value
    .split(",")
    .map((label) => label.trim())
    .filter(Boolean);
};
