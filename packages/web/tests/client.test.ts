import { afterEach, describe, expect, it, vi } from "vitest";

import { getPrice, listTokens } from "../src/api/client";

const respond = (body: unknown, status = 200) =>
  vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

afterEach(() => vi.unstubAllGlobals());

describe("api client", () => {
  it("lists tokens from the API", async () => {
    const fetchMock = respond([{ symbol: "AXS", name: "Axie Infinity Shard", address: "0xaxs", decimals: 18 }]);
    vi.stubGlobal("fetch", fetchMock);

    const tokens = await listTokens();

    expect(fetchMock).toHaveBeenCalledWith("http://localhost:8000/tokens/");
    expect(tokens[0].symbol).toBe("AXS");
  });

  it("encodes the symbol when fetching a price", async () => {
    const fetchMock = respond({ symbol: "AXS", price_usdc: 6.5 });
    vi.stubGlobal("fetch", fetchMock);

    expect((await getPrice("a/x")).price_usdc).toBe(6.5);
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:8000/tokens/a%2Fx/price");
  });

  it("throws the API error detail on failure", async () => {
    vi.stubGlobal("fetch", respond({ detail: "Token 'foo' not found" }, 404));

    await expect(getPrice("foo")).rejects.toThrow("Token 'foo' not found");
  });
});
