import { hasJsonContentType, JSON_HEADERS } from "./headers";

export class HttpResponseError extends Error {
  constructor(public readonly status: number) {
    super(`Request failed (${status})`);
    this.name = "HttpResponseError";
  }
}

export function isJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function fetchJson(
  url: string,
  options: RequestInit = {},
): Promise<unknown> {
  const headers = new Headers(options.headers);
  if (!headers.has("Accept")) {
    headers.set("Accept", JSON_HEADERS.accept.Accept);
  }

  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    throw new HttpResponseError(response.status);
  }
  if (!hasJsonContentType(response)) {
    throw new Error("Expected a JSON response");
  }

  const payload: unknown = await response.json();
  return payload;
}
