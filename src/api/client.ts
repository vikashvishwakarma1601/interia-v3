/**
* Shared Axios instance for the app API.
*
* - Attaches the access token on outgoing requests (except auth-related paths).
* - On 401, attempts one refresh via refresh token, then retries the original
request
* (except on `/auth` and `/st-core` paths other than session refresh — those
reject so
* callers can show invalid link / credentials errors).
* - Uses a single in-flight refresh so concurrent 401s do not spam the refresh
endpoint.
* - Tokens live in localStorage; see `@/constants/auth` for keys and login path.
* - Refresh/credential header handling: `@/lib/auth-session` (tokens are in
response headers;
* Orval `apiClient` returns body only).
*/

import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";

import { LOGIN_PATH } from "@/constants/auth";
import {
  clearAllSessionTokens,
  getAccessToken,
  getRefreshToken,
  persistSessionTokensFromHeaders,
} from "@/lib/SessionTokens";

/** Paths where we must not send Authorization (login, refresh, public auth,
etc.). */
const AUTH_EXCLUDED_PREFIXES: readonly string[] = ["/auth"];

/**
 * Extends Axios config with a private flag so we retry the failed request only
 * after a successful refresh; avoids infinite 401 → refresh → 401 loops.
 */

type RequestConfigWithRefreshRetry = InternalAxiosRequestConfig & {
  _retriedAfterRefresh?: boolean;
};

/**
 * Serializes query params using repeated keys instead of bracket notation.
 * Axios default produces `agentIds[]=uuid` but the API expects `agentIds=uuid`.
 */

function serializeParams(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(item)}`);
      }
    } else {
      parts.push(
        `${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`,
      );
    }
  }
  return parts.join("&");
}

export const axiosInstance: AxiosInstance = axios.create({
  // Dev: rely on Vite proxy (see vite.config) so requests are same-origin.
  // Prod: full API origin from env.
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  headers: {
    "Content-Type": "application/json",
  },
  paramsSerializer: serializeParams,
});

/** Holds the shared refresh promise so parallel requests await the same refresh. */

let refreshInFlight: Promise<void> | null = null;
/** Full page navigation to login; avoids redirect loop if already on login. */
function redirectToLogin(): void {
  if (window.location.pathname !== LOGIN_PATH) {
    window.location.href = LOGIN_PATH;
  }
}

/** Clears session and navigates to login; use after refresh 401, failed refresh,
or post-retry 401. */

function endSessionAndReject(error: unknown): Promise<never> {
  clearAllSessionTokens();
  redirectToLogin();
  return Promise.reject(error);
}

function sessionRefreshUrl(): string {
  const prefix = process.env.NEXT_PUBLIC_API_BASE_URL || "";
  return prefix ? `${prefix.replace(/\/$/, "")}/auth/refresh` : "/auth/refresh";
}

export async function refreshSessionTokens(): Promise<void> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new Error("No refresh token");
  }
  const response = await axios.post(
    sessionRefreshUrl(),
    {},
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshToken}`,
      },
    },
  );
  persistSessionTokensFromHeaders(response.headers);
}

/**
 * Ensures at most one refresh runs at a time. Dynamic import breaks a potential
 * circular dependency between this module and `@/lib/auth-session`.
 */

function ensureSessionRefresh(): Promise<void> {
  if (!refreshInFlight) {
    refreshInFlight = refreshSessionTokens();
  }
  return refreshInFlight;
}

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // Remove the default JSON content-type for FormData requests so Axios
  // auto-sets "multipart/form-data" with the correct boundary.
  if (config.data instanceof FormData) {
    config.headers.delete("Content-Type");
  }
  const isAuthPath = AUTH_EXCLUDED_PREFIXES.some((prefix) =>
    config.url?.startsWith(prefix),
  );

  if (!isAuthPath) {
    const token = getAccessToken();
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    // Only handle HTTP 401 from Axios; everything else passes through unchanged.
    if (!axios.isAxiosError(error) || error.response?.status !== 401) {
      return Promise.reject(error);
    }
    const config = error.config as RequestConfigWithRefreshRetry | undefined;
    if (!config) {
      return Promise.reject(error);
    }
    const url = config.url ?? "";
    const isRefreshCall = url.includes("/session/refresh");

    // Branch order matters: `/auth/session/refresh` matches `/auth` — handle refresh 401 first

    // so we clear session and redirect instead of surfacing the error like other auth paths.
    // Refresh endpoint itself returned 401 → session is dead; do not retry refresh.

    if (isRefreshCall) {
      return endSessionAndReject(error);
    }

    // Login, magic-link consume, etc.: 401 is not “access expired” — do not refresh or redirect.

    const isAuthExcludedPath = AUTH_EXCLUDED_PREFIXES.some((prefix) =>
      url.startsWith(prefix),
    );
    if (isAuthExcludedPath) {
      return Promise.reject(error);
    }

    // Already retried once after refresh; second 401 means user must sign in again.
    if (config._retriedAfterRefresh) {
      return endSessionAndReject(error);
    }
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      return endSessionAndReject(error);
    }

    try {
      await ensureSessionRefresh();
    } catch {
      await ensureSessionRefresh();
      return endSessionAndReject(error);
    }
    const newAccess = getAccessToken();
    if (!newAccess) {
      return endSessionAndReject(error);
    }

    config._retriedAfterRefresh = true;
    config.headers.set("Authorization", `Bearer ${newAccess}`);
    return axiosInstance.request(config);
  },
);

/**
 * Thin wrapper: same instance as above, returns `response.data` only.
 * Orval uses this as the mutator for generated API functions.
 */

export const apiClient = <T>(config: AxiosRequestConfig): Promise<T> =>
  axiosInstance.request<T>(config).then((response) => response.data);
