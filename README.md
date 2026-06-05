# cli-wallet-skill

A minimal CLI wallet skill for interacting with EVM blockchains through natural language in Codex or Claude Code.

Instead of running commands manually, you simply tell Codex what you want to do:

> "Check my balance"  
> "Send 0.01 ETH to 0x1234..."  
> "Show the NFTs owned by 0xabcd..."  
> "Display NFT #1 image URL"

Codex uses the `SKILL.md` guidance, `scripts/run-wallet.sh`, `wallet.js`, and Alchemy's API to execute blockchain operations on your behalf.

## Features

- Check ETH balance of any address
- Send ETH on Sepolia testnet after explicit signature approval
- Look up transaction status
- List NFTs owned by any address (ERC721 / ERC1155)
- Fetch NFT metadata and image URLs
- Install as a Codex skill using the repository root as the skill folder

## Requirements

- [Node.js](https://nodejs.org/) v18 or later
- [Alchemy](https://dashboard.alchemy.com) API key (free tier works)
- A funded Sepolia testnet wallet (get free ETH from [Alchemy Faucet](https://sepoliafaucet.com))

## Installation as a Codex Skill

Install this repository into your Codex skills directory:

```bash
git clone https://github.com/kofujimura/cli-wallet-skill.git ~/.codex/skills/cli-wallet-skill
cd ~/.codex/skills/cli-wallet-skill
npm install
cp .env.example .env.local   # then fill in your keys
```

Restart Codex so the skill is discovered. Then ask for wallet tasks naturally, for example:

```text
/cli-wallet-skill Check my Sepolia ETH balance
/cli-wallet-skill 私の持っているSepoliaETHはいくらですか？
```

## Installation as a Claude Code Skill

To use this wallet from **any directory** in Claude Code (not just this project), install it as a global skill:

```bash
# Clone the repo
git clone https://github.com/kofujimura/cli-wallet-skill.git ~/.claude/skills/cli-wallet-skill
cd ~/.claude/skills/cli-wallet-skill
npm install
cp .env.example .env.local   # then fill in your keys
```

Once installed, open Claude Code in any directory and type `/cli-wallet-skill` to activate the skill.

---

## Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/kofujimura/cli-wallet-skill.git
   cd cli-wallet-skill
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create your wallet and `.env.local`**

   Generate a new private key:

   ```bash
   node -e "const {generatePrivateKey, privateKeyToAccount} = require('viem/accounts'); const pk = generatePrivateKey(); console.log('WALLET_PRIVATE_KEY=' + pk); console.log('WALLET_ADDRESS=' + privateKeyToAccount(pk).address);"
   ```

   Copy `.env.example` to `.env.local` and fill in the values:

   ```bash
   cp .env.example .env.local
   ```

   > **Warning:** `.env.local` contains your private key. It is excluded from git via `.gitignore`. Never commit it.

4. **Get Sepolia test ETH**

   Send some Sepolia ETH to your wallet address from a faucet:
   - [Alchemy Faucet](https://sepoliafaucet.com)
   - [Google Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)

## Usage

### Direct CLI commands

```bash
node wallet.js address                          # Show wallet address
node wallet.js balance                          # Show your ETH balance
node wallet.js balance 0xABCD...               # Show any address's balance
node wallet.js send 0xABCD... 0.01 --confirm-signature
                                                # Send 0.01 ETH after explicit approval
node wallet.js tx 0x1234...                    # Get transaction status
```

`send` will refuse to run without `--confirm-signature`. This is a deliberate safety guard so read-only commands can run without approval while signing or broadcasting transactions requires an explicit approval step.

### Via Codex (natural language)

Open Codex with this skill installed and ask:

```text
Check my balance
私の持っているNFTはありますか？
Send 0.005 ETH to 0x1234...
Check transaction 0x1234...
```

Codex should run read-only operations without asking for approval. For any operation that signs or broadcasts a transaction, Codex should ask for explicit signature approval first.

### Via Claude Code (natural language)

Open this directory in Claude Code and just ask:

```
Check my balance
Send 0.005 ETH to 0x1234...
Show all NFTs owned by 0xabcd...
What is the image URL of the first NFT?
Show the transaction history of my wallet
```

Claude will translate your request into the appropriate `wallet.js` command or Alchemy API call and execute it.

## Security Notes

- This wallet is intended for **testnet use only**. Do not use it with real funds.
- The private key is stored in `.env.local` as plaintext. For production use, consider storing it in your OS keychain via [keytar](https://github.com/atom/node-keytar) or an encrypted [Ethereum keystore](https://docs.ethers.org/v6/api/wallet/#Wallet_fromEncryptedJson).
- `.env.local` is in `.gitignore` — always verify it is not tracked before pushing.
- Read-only operations should not prompt for approval.
- Signing operations must prompt for explicit approval and then pass `--confirm-signature`.

## Project Structure

```
cli-wallet-skill/
├── SKILL.md         # Codex skill instructions
├── scripts/
│   └── run-wallet.sh
├── wallet.js        # Core CLI script (address, balance, send, tx)
├── .env.example     # Environment variable template
├── .env.local       # Your secrets — never committed (gitignored)
├── .gitignore
├── package.json
└── README.md
```

## Extending the Skill

To add new capabilities (e.g. ERC20 transfers, NFT minting), add a new command block to `wallet.js` and describe the new command in this README so Claude knows it exists.

## License

MIT
