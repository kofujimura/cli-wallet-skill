#!/usr/bin/env bash
set -euo pipefail

project_dir="${CLI_WALLET_PROJECT:-}"

if [[ -z "$project_dir" && -f "$PWD/wallet.js" ]]; then
  project_dir="$PWD"
fi

if [[ -z "$project_dir" ]]; then
  script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  project_dir="$(cd "$script_dir/.." && pwd)"
fi

if [[ ! -f "$project_dir/wallet.js" ]]; then
  echo "wallet.js not found in $project_dir" >&2
  exit 1
fi

cd "$project_dir"
exec node wallet.js "$@"
