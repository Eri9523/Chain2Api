# SmartContracts-to-API

A clean-architecture API service that bridges the gap between Ronin Network smart contracts and RESTful endpoints.

## Overview

This project exposes a simplified HTTP API to interact with complex smart contracts (ERC20 tokens, DEXs, etc.) on the Ronin blockchain. It abstracts away the complexity of Web3, ABIs, and contract interactions, providing a clean interface for developers.


## Repository Layout

```
packages/
  core/   Shared domain models, ports and language-neutral contracts (ABIs, OpenAPI schema)
  api/    FastAPI service that exposes the contracts over REST
  web/    React + Vite client typed from the shared OpenAPI schema
```

Each package keeps its code in `src/` and its tests in `tests/`. Python packages form a
[uv](https://docs.astral.sh/uv/) workspace; JavaScript packages form an npm workspace.

## Setup

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    uv sync
    npm install
    ```
3.  **Configure Environment**:
    Copy `packages/api/.env.example` to `packages/api/.env` and set your provider URL:
    ```env
    WEB3_HTTPS_PROVIDER_URL=https://api.roninchain.com/rpc
    ```

## API Endpoints

Once running, the API provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tokens/` | List all supported tokens |
| `GET` | `/tokens/{symbol}/balance/{address}` | Get token balance for a wallet |
| `GET` | `/tokens/{symbol}/price` | Get current price in USDC (via Katana) |
| `GET` | `/tokens/{symbol}/supply` | Get total token supply |

## Running

```bash
uv run uvicorn chain2api_api.main:app --reload   # API on http://localhost:8000
npm run dev                                      # web on http://localhost:5173
```

Visit `http://localhost:8000/docs` for the interactive Swagger UI. Set `VITE_API_URL` to point the web app at another API.

## Tests

```bash
uv run pytest
npm test
```

## Shared API Contract

`packages/core/src/chain2api_core/contracts/openapi.json` is generated from the API and checked by a test.
After changing an endpoint, regenerate it and the web types:

```bash
uv run python -m chain2api_api.openapi
npm run gen:api -w @chain2api/web
```
