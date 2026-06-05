---
name: cli-wallet-skill
description: Use this skill when the user asks to work with their CLI Wallet, Sepolia ETH, EVM wallet balance, wallet address, Sepolia testnet transactions, transaction status, or to send test ETH using the local cli-wallet project. Trigger on requests such as "/cli-wallet-skill", "SepoliaETHはいくら", "ウォレット残高", "send Sepolia ETH", or "check tx".
---

# CLI Wallet Skill

Use the local CLI wallet project to inspect and operate the user's Sepolia testnet wallet.

## Security

- Treat `.env.local` as secret material. Never print, copy, commit, or restate private keys or API keys.
- It is okay to show the public wallet address, balances, transaction hashes, and explorer URLs.
- Do not ask for approval for read-only operations: `address`, `balance`, `balance <address>`, NFT ownership checks, metadata lookups, and `tx <hash>`.
- Always ask the user for explicit signature approval before any operation that signs or broadcasts a transaction, including ETH transfers, NFT transfers, token transfers, mints, approvals, or contract writes.
- After approval, include the signature guard flag required by the wallet script: `--confirm-signature`.
- This wallet is for Sepolia testnet use.

## Project Location

Prefer running commands from the skill directory because it contains `wallet.js`, `package.json`, dependencies, and `.env.local` after setup.

If the current working directory contains `wallet.js`, use the current directory instead.

## Commands

Use the bundled helper:

```bash
scripts/run-wallet.sh <command> [args]
```

Supported commands:

```bash
address
balance
balance <address>
send <to-address> <amount-eth> --confirm-signature
tx <transaction-hash>
```

## Workflow

1. For balance questions, run `balance` and answer with the ETH amount and public address.
2. For wallet address questions, run `address`.
3. For transaction status questions, run `tx <hash>` and summarize status, block, and gas used.
4. For send requests, verify address format and amount, ask the user to approve signing, then run `send <to> <amountEth> --confirm-signature`. Return the transaction hash and Sepolia Etherscan URL.
5. If dependencies are missing, run `npm install --cache /private/tmp/cli-wallet-npm-cache` in the wallet project, then retry.

Network access may be needed for Sepolia RPC calls through Alchemy.
