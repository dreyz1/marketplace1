# SUI NFT Marketplace - Deployment Guide

This guide will help you deploy the NFT marketplace smart contract to SUI testnet and configure the frontend.

## Prerequisites

1. **Install SUI CLI**
   ```bash
   cargo install --locked --git https://github.com/MystenLabs/sui.git --branch testnet sui
   ```

2. **Create a SUI Wallet**
   ```bash
   sui client new-address ed25519
   ```

3. **Get Testnet SUI Tokens**
   - Visit: https://discord.gg/sui
   - Use the #testnet-faucet channel
   - Request tokens: `!faucet <YOUR_ADDRESS>`

4. **Switch to Testnet**
   ```bash
   sui client switch --env testnet
   ```

## Step 1: Deploy Smart Contract

1. **Navigate to the project root** (where Move.toml is located)

2. **Build the contract**
   ```bash
   sui move build
   ```

3. **Deploy to testnet**
   ```bash
   sui client publish --gas-budget 100000000
   ```

4. **Save the deployment output**
   After deployment, you'll see output like:
   ```
   ╭─────────────────────────────────────────────────────────────────────────╮
   │ Object Changes                                                          │
   ├─────────────────────────────────────────────────────────────────────────┤
   │ Created Objects:                                                        │
   │  ┌──                                                                    │
   │  │ ObjectID: 0xABCD...1234  <- MARKETPLACE_ID                          │
   │  │ Sender: 0x...                                                        │
   │  │ Owner: Shared                                                        │
   │  │ ObjectType: 0xPACKAGE_ID::simple_nft::Marketplace                   │
   │  └──                                                                    │
   │  ┌──                                                                    │
   │  │ ObjectID: 0xEFGH...5678  <- ADMIN_CAP_ID                            │
   │  │ Sender: 0x...                                                        │
   │  │ Owner: Account Address                                               │
   │  │ ObjectType: 0xPACKAGE_ID::simple_nft::AdminCap                      │
   │  └──                                                                    │
   ╰─────────────────────────────────────────────────────────────────────────╯
   │ Published Objects:                                                      │
   │  ┌──                                                                    │
   │  │ PackageID: 0x1234...ABCD  <- PACKAGE_ID                             │
   │  └──                                                                    │
   ```

5. **Copy these three IDs:**
   - `PACKAGE_ID` - The published package ID
   - `MARKETPLACE_ID` - The Marketplace shared object ID
   - `ADMIN_CAP_ID` - The AdminCap object ID (for fee withdrawal)

## Step 2: Configure Frontend

1. **Create a `.env` file** in the project root:
   ```bash
   touch .env
   ```

2. **Add your contract addresses** to `.env`:
   ```env
   VITE_PACKAGE_ID=0xYOUR_PACKAGE_ID_HERE
   VITE_MARKETPLACE_ID=0xYOUR_MARKETPLACE_ID_HERE
   VITE_ADMIN_CAP_ID=0xYOUR_ADMIN_CAP_ID_HERE
   ```

3. **Example `.env` file:**
   ```env
   VITE_PACKAGE_ID=0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
   VITE_MARKETPLACE_ID=0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890
   VITE_ADMIN_CAP_ID=0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321
   ```

## Step 3: Test the Deployment

1. **Restart the development server**
   ```bash
   npm run dev
   ```

2. **Connect your wallet** in the browser

3. **Test minting an NFT:**
   - Click "Create" button
   - Fill in NFT details
   - Confirm the transaction in your wallet
   - Wait for confirmation

4. **Test listing an NFT:**
   - Go to "My Collection"
   - Click on an NFT you own
   - Click "List for Sale"
   - Set a price and confirm

5. **Test buying an NFT:**
   - Browse listed NFTs
   - Click "Buy Now" on a listed NFT
   - Confirm the purchase

## Troubleshooting

### "Contract Not Deployed" Error
- Make sure you've added the contract addresses to `.env`
- Restart the dev server after adding environment variables
- Verify the addresses are correct (start with `0x`)

### Transaction Fails
- Check you have enough SUI for gas fees
- Verify you're connected to testnet
- Check the browser console for detailed error messages

### Wallet Connection Issues
- Make sure you have a SUI wallet extension installed (Sui Wallet, Suiet, etc.)
- Switch your wallet to testnet network
- Refresh the page after connecting

## Verify Deployment

You can verify your deployment on the SUI Explorer:

**Testnet Explorer:**
- https://suiexplorer.com/?network=testnet
- Search for your PACKAGE_ID or MARKETPLACE_ID

## Smart Contract Functions

Once deployed, your marketplace supports:

1. **Mint NFT** - Create new NFTs with metadata
2. **List NFT** - List NFTs for sale with custom pricing
3. **Buy NFT** - Purchase listed NFTs (2% marketplace fee)
4. **Cancel Listing** - Remove NFTs from sale
5. **Transfer NFT** - Send NFTs to other addresses
6. **Burn NFT** - Permanently destroy NFTs
7. **Update Description** - Modify NFT descriptions
8. **Withdraw Fees** - Admin function to collect marketplace fees

## Network Information

**SUI Testnet:**
- RPC: https://fullnode.testnet.sui.io:443
- Faucet: Discord #testnet-faucet
- Explorer: https://suiexplorer.com/?network=testnet

## Next Steps

1. **Test all marketplace functions** thoroughly on testnet
2. **Deploy to mainnet** when ready (same process, different network)
3. **Update frontend** with mainnet contract addresses
4. **Monitor transactions** using SUI Explorer

## Support

- SUI Documentation: https://docs.sui.io
- SUI Discord: https://discord.gg/sui
- GitHub Issues: Report bugs in your repository

---

**Important:** Never share your private keys or seed phrases. Keep your ADMIN_CAP_ID secure as it controls fee withdrawal.
