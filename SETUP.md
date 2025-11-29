# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Truffle
- OpenZeppelin contracts
- HDWallet Provider
- dotenv

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
MNEMONIC=your twelve word mnemonic phrase here
INFURA_PROJECT_ID=your_infura_project_id
```

**Getting a mnemonic:**
- Use MetaMask to export your seed phrase
- Or generate a new one using a tool like [Ian Coleman's BIP39 Tool](https://iancoleman.io/bip39/)

**Getting Infura Project ID:**
1. Go to [Infura.io](https://infura.io)
2. Create a free account
3. Create a new project
4. Copy your Project ID

### 3. Compile Contracts

```bash
truffle compile
```

### 4. Deploy Contracts

#### Option A: Local Development

```bash
# Start Truffle console
truffle develop

# In the console, run:
migrate
```

#### Option B: Testnet (Sepolia)

```bash
truffle migrate --network sepolia
```

#### Option C: Testnet (Polygon Mumbai)

```bash
truffle migrate --network mumbai
```

### 5. Get Contract Addresses

After deployment, you'll see output like:

```
CoffeeToken deployed at: 0x1234...
CoffeeNFT deployed at: 0x5678...
CentralPerkShop deployed at: 0x9abc...
```

### 6. Update Frontend Configuration

Open `frontend/script.js` and update the `CONFIG` object:

```javascript
const CONFIG = {
    COFFEE_TOKEN_ADDRESS: '0x1234...', // Your CoffeeToken address
    COFFEE_NFT_ADDRESS: '0x5678...',   // Your CoffeeNFT address
    SHOP_CONTRACT_ADDRESS: '0x9abc...', // Your CentralPerkShop address
    // ... rest stays the same
};
```

**Optional: Use Full ABIs**

For better functionality, you can use the full ABIs from compiled contracts:

1. After compiling, check `build/contracts/CoffeeToken.json`
2. Copy the `abi` array
3. Replace the simplified ABI in `script.js`

### 7. Get Test Tokens

After deployment, the deployer account receives 1,000,000 CPCT tokens. To use the dApp:

1. **If using local network:**
   - The deployer account in Truffle console has tokens
   - Transfer some to your MetaMask account

2. **If using testnet:**
   - You'll need to transfer tokens from deployer to your MetaMask account
   - Or add a mint function call in the migration script

### 8. Run Frontend

```bash
cd frontend
python -m http.server 8000
```

Or use any local server. Open `http://localhost:8000` in your browser.

### 9. Connect MetaMask

1. Make sure MetaMask is installed
2. Connect to the correct network:
   - Local: `http://127.0.0.1:8545` (add as custom network)
   - Sepolia: Add Sepolia testnet
   - Mumbai: Add Polygon Mumbai testnet
3. Import the account that has tokens (or get tokens transferred to your account)
4. Click "Connect Wallet" in the dApp

## Troubleshooting

### "Contract not found" error
- Make sure contract addresses are correct in `script.js`
- Verify contracts are deployed on the network you're connected to

### "Insufficient balance" error
- Transfer tokens from deployer account to your MetaMask account
- Or modify the migration to mint tokens to your address

### MetaMask connection issues
- Make sure you're on the correct network
- Try refreshing the page
- Check browser console for errors

### Contract compilation errors
- Make sure OpenZeppelin contracts are installed: `npm install @openzeppelin/contracts`
- Check Solidity version matches (0.8.19)

## Next Steps

- Replace placeholder character images with actual sprites
- Customize colors and styling
- Add more coffee types
- Deploy to mainnet (when ready)

