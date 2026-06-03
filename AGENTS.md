# cli-wallet — Agent Context

This project is a minimal CLI wallet for EVM blockchains (Sepolia testnet).
When the user asks about wallet operations, use `wallet.js` and the Alchemy API.

## Wallet

- **Address**: read from `WALLET_ADDRESS` in `.env.local`
- **Network**: Sepolia testnet
- **RPC**: Alchemy (`ALCHEMY_API_KEY` in `.env.local`)

## Available commands

```bash
node wallet.js address                  # Show wallet address
node wallet.js balance                  # Show wallet ETH balance
node wallet.js balance <address>        # Show any address's ETH balance
node wallet.js send <to> <amountEth>    # Send ETH (e.g. node wallet.js send 0xABCD... 0.01)
node wallet.js tx <hash>                # Get transaction status
```

## NFT queries (use Alchemy NFT API directly)

For NFT operations, call the Alchemy NFT API with `ALCHEMY_API_KEY`:

| Operation | Endpoint |
|---|---|
| List NFTs owned by address | `GET /nft/v3/{key}/getNFTsForOwner?owner={address}&withMetadata=true` |
| Get NFT metadata | `GET /nft/v3/{key}/getNFTMetadata?contractAddress={contract}&tokenId={id}` |
| List NFTs in a contract | `GET /nft/v3/{key}/getNFTsForContract?contractAddress={contract}&withMetadata=true` |

Base URL: `https://eth-sepolia.g.alchemy.com`

## Transaction history

Use `alchemy_getAssetTransfers` JSON-RPC method via POST to `https://eth-sepolia.g.alchemy.com/v2/{key}`.

## Image display

CLI cannot render images. Always return the image URL and suggest the user open it in a browser or run `open <file>` on macOS.

## Security

`.env.local` contains the private key. It is gitignored. Never display the private key in responses.
