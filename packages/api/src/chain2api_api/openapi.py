"""Export the API OpenAPI schema to the shared core contracts."""
import json
from pathlib import Path

import chain2api_core

CONTRACT_PATH = Path(chain2api_core.__file__).parent / "contracts" / "openapi.json"


def build_schema() -> dict:
    from chain2api_api.main import app

    return app.openapi()


def main() -> None:
    CONTRACT_PATH.write_text(json.dumps(build_schema(), indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {CONTRACT_PATH}")


if __name__ == "__main__":
    main()
