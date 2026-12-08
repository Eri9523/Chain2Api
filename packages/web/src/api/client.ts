import type { components } from "./schema";

export type TokenInfo = components["schemas"]["TokenInfo"];
export type TokenPrice = components["schemas"]["TokenPrice"];

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  const body = await response.json();
  if (!response.ok) throw new Error(body?.detail ?? `Request failed with ${response.status}`);
  return body as T;
}

export const listTokens = () => getJson<TokenInfo[]>("/tokens/");

export const getPrice = (symbol: string) =>
  getJson<TokenPrice>(`/tokens/${encodeURIComponent(symbol)}/price`);
