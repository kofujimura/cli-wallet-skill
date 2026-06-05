#!/usr/bin/env node
/**
 * CLI Wallet — Sepolia testnet
 * Usage: node wallet.js <command> [args]
 *
 * Commands:
 *   address                        — show wallet address
 *   balance [address]              — get ETH balance
 *   send <to> <amountEth> --confirm-signature
 *                                  — send ETH after explicit approval
 *   tx <hash>                      — get transaction status
 */

const { createPublicClient, createWalletClient, http, formatEther, parseEther, isAddress } = require("viem");
const { sepolia } = require("viem/chains");
const { privateKeyToAccount } = require("viem/accounts");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env.local") });

const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY;
const RPC_URL = `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`;

const account = privateKeyToAccount(process.env.WALLET_PRIVATE_KEY);

const publicClient = createPublicClient({ chain: sepolia, transport: http(RPC_URL) });
const walletClient = createWalletClient({ account, chain: sepolia, transport: http(RPC_URL) });

async function main() {
  const [cmd, ...args] = process.argv.slice(2);

  if (!cmd || cmd === "address") {
    console.log("Address:", account.address);
    return;
  }

  if (cmd === "balance") {
    const addr = args[0] || account.address;
    if (!isAddress(addr)) { console.error("Invalid address"); process.exit(1); }
    const raw = await publicClient.getBalance({ address: addr });
    console.log(`Balance of ${addr}: ${formatEther(raw)} ETH`);
    return;
  }

  if (cmd === "send") {
    const [to, amountEth, approvalFlag] = args;
    if (!to || !amountEth) { console.error("Usage: send <to> <amountEth> --confirm-signature"); process.exit(1); }
    if (!isAddress(to)) { console.error("Invalid address"); process.exit(1); }
    if (approvalFlag !== "--confirm-signature") {
      console.error("Signature approval required. Re-run with --confirm-signature only after the user explicitly approves this transfer.");
      process.exit(1);
    }
    console.log(`Sending ${amountEth} ETH to ${to}...`);
    const hash = await walletClient.sendTransaction({
      to,
      value: parseEther(amountEth),
    });
    console.log("TX Hash:", hash);
    console.log(`Explorer: https://sepolia.etherscan.io/tx/${hash}`);
    return;
  }

  if (cmd === "tx") {
    const [hash] = args;
    if (!hash) { console.error("Usage: tx <hash>"); process.exit(1); }
    const receipt = await publicClient.getTransactionReceipt({ hash });
    if (!receipt) { console.log("Transaction pending or not found"); return; }
    console.log("Status:", receipt.status === "success" ? "✅ Success" : "❌ Failed");
    console.log("Block:", receipt.blockNumber.toString());
    console.log("Gas used:", receipt.gasUsed.toString());
    return;
  }

  console.error("Unknown command:", cmd);
  process.exit(1);
}

main().catch(e => { console.error(e.message); process.exit(1); });
