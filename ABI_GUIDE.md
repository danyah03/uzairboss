# ABI Extraction Guide

## Why Use Full ABIs?

The simplified ABIs in `frontend/script.js` work for basic functionality, but using full ABIs from compiled contracts provides:
- Complete function signatures
- Event definitions
- Better error handling
- Full type information

## How to Get Full ABIs

### Step 1: Compile Contracts

```bash
truffle compile
```

### Step 2: Locate Compiled Contract Files

After compilation, you'll find JSON files in `build/contracts/`:
- `CoffeeToken.json`
- `CoffeeNFT.json`
- `CentralPerkShop.json`

### Step 3: Extract ABIs

#### Option A: Manual Copy

1. Open `build/contracts/CoffeeToken.json`
2. Find the `"abi"` field (it's a JSON array)
3. Copy the entire array
4. In `frontend/script.js`, replace:
   ```javascript
   COFFEE_TOKEN_ABI: [
       "function balanceOf(address owner) view returns (uint256)",
       // ... simplified ABI
   ],
   ```
   With:
   ```javascript
   COFFEE_TOKEN_ABI: [
       // Paste the full ABI array here
   ],
   ```

#### Option B: Using Node.js Script

Create a file `extract-abis.js`:

```javascript
const fs = require('fs');
const path = require('path');

const contracts = ['CoffeeToken', 'CoffeeNFT', 'CentralPerkShop'];

contracts.forEach(contractName => {
    const filePath = path.join(__dirname, 'build', 'contracts', `${contractName}.json`);
    const contractData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    console.log(`\n// ${contractName} ABI:`);
    console.log(`const ${contractName.toUpperCase().replace(/([A-Z])/g, '_$1').substring(1)}_ABI = ${JSON.stringify(contractData.abi, null, 2)};`);
});
```

Run:
```bash
node extract-abis.js > abis.txt
```

Then copy the ABIs from `abis.txt` to `script.js`.

### Step 4: Update script.js

Replace the simplified ABIs with the full ones:

```javascript
const CONFIG = {
    COFFEE_TOKEN_ADDRESS: '0x...',
    COFFEE_NFT_ADDRESS: '0x...',
    SHOP_CONTRACT_ADDRESS: '0x...',
    
    // Full ABIs from compiled contracts
    COFFEE_TOKEN_ABI: [
        // Full ABI array here
    ],
    
    COFFEE_NFT_ABI: [
        // Full ABI array here
    ],
    
    SHOP_CONTRACT_ABI: [
        // Full ABI array here
    ]
};
```

## Important Events

Make sure your full ABIs include these events for proper event listening:

### CoffeeToken
- `Transfer(address indexed from, address indexed to, uint256 value)`
- `Approval(address indexed owner, address indexed spender, uint256 value)`

### CoffeeNFT
- `CoffeeMinted(address indexed to, uint256 indexed tokenId, string coffeeType, string servedBy)`
- `Transfer(address indexed from, address indexed to, uint256 indexed tokenId)`

### CentralPerkShop
- `CoffeePurchased(address indexed buyer, string coffeeType, string servedBy, uint256 tokenId, uint256 price)`
- `TokenSentToFriend(address indexed from, address indexed to, string friendName, uint256 amount)`

## Testing ABIs

After updating, test the connection:

1. Open browser console
2. Connect wallet
3. Check for any ABI-related errors
4. Try a simple function call like `balanceOf()`

## Notes

- Full ABIs are larger but more reliable
- Simplified ABIs work for basic operations
- Always use full ABIs in production
- Keep ABIs updated when contracts change

