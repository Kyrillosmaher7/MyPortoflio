/**
 * apiClient.js
 *
 * Thin wrapper around fetch, ready for the day this portfolio
 * talks to a real backend. Centralizes base URL, headers, and
 * error handling so every service file stays simple.
 *
 * Usage later:
 *   import { apiClient } from './apiClient';
 *   const data = await apiClient.get('/publications');
 *
 * For now, nothing calls this — services/*.js read from
 * src/data/*.js directly while DATA_SOURCE === 'static'.
 * Flip DATA_SOURCE to 'api' once VITE_API_BASE_URL points
 * somewhere real, and the service functions below already
 * know how to use it.
 */

export const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || "static"; // 'static' | 'api'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
const DEFAULT_TIMEOUT_MS = 10000;

class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

async function request(path, { method = "GET", body, headers, timeout = DEFAULT_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const payload = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      throw new ApiError(
        payload?.message || `Request failed with status ${response.status}`,
        response.status,
        payload
      );
    }

    return payload;
  } finally {
    clearTimeout(timer);
  }
}

export const apiClient = {
  get: (path, options) => request(path, { ...options, method: "GET" }),
  post: (path, body, options) => request(path, { ...options, method: "POST", body }),
  put: (path, body, options) => request(path, { ...options, method: "PUT", body }),
  delete: (path, options) => request(path, { ...options, method: "DELETE" }),
};

export { ApiError };
