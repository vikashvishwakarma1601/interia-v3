import type { AxiosResponseHeaders, RawAxiosResponseHeaders } from "axios";

import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "@/constants/auth";

type HeaderMap = AxiosResponseHeaders | RawAxiosResponseHeaders;

function readHeader(headers: HeaderMap, key: string): string | null {
  const value = headers[key];
  return typeof value === "string" && value.length > 0 ? value : null;
}
export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}
export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}
function setAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}
function setRefreshToken(token: string): void {
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
}
function clearRefreshToken(): void {
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function clearAllSessionTokens(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  clearRefreshToken();
}

export function persistSessionTokens(
  accessToken: string,
  refreshToken?: string,
): void {
  setAccessToken(accessToken);
  if (refreshToken) {
    setRefreshToken(refreshToken);
  } else {
    clearRefreshToken();
  }
}

/**
 * Persists SuperTokens headers when present.
 * Throws when access token is missing.
 */
export function persistSessionTokensFromHeaders(headers: HeaderMap): void {
  const accessToken = readHeader(headers, "st-access-token");
  if (!accessToken) {
    throw new Error("No access token in response headers");
  }
  setAccessToken(accessToken);
  const refreshToken = readHeader(headers, "st-refresh-token");
  if (refreshToken) {
    setRefreshToken(refreshToken);
  } else {
    clearRefreshToken();
  }
}
