import { useEffect, useState } from "react";

import { getPrice, listTokens, type TokenInfo } from "./api/client";

type Row = TokenInfo & { price?: number };

export default function App() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState<string>();

  useEffect(() => {
    listTokens()
      .then((tokens) =>
        Promise.all(
          tokens.map((token) =>
            getPrice(token.symbol).then(
              ({ price_usdc }) => ({ ...token, price: price_usdc }),
              () => token,
            ),
          ),
        ),
      )
      .then(setRows, (e: Error) => setError(e.message));
  }, []);

  return (
    <main>
      <h1>Chain2Api tokens</h1>
      {error && <p role="alert">{error}</p>}
      <table>
        <thead>
          <tr><th>Symbol</th><th>Name</th><th>Price (USDC)</th><th>Address</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.symbol}>
              <td>{row.symbol}</td>
              <td>{row.name}</td>
              <td>{row.price ?? "n/a"}</td>
              <td><code>{row.address}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
