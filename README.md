# Central Perk - Friends Coffee Shop dApp

A fully functional decentralized application (dApp) themed after the iconic Central Perk coffee shop from the TV show "Friends". This dApp integrates blockchain technology using Truffle, featuring ERC-20 tokens, NFTs, and interactive character animations.

## 🌟 Features

- **Friends Theme**: Central Perk coffee shop with animated characters (Rachel, Phoebe, Ross, Joey, Chandler, Monica)
- **Blockchain Integration**: 
  - ERC-20 Coffee Token (CPCT) for transactions
  - Coffee NFTs minted on purchase
  - Smart contract interactions via Truffle
- **Interactive Animations**: 
  - GSAP-powered character animations
  - CSS animations for idle states
  - Character reactions to purchases
  - Coffee steam and ambient effects
- **Wallet Integration**: MetaMask connection for Web3 interactions
- **Responsive Design**: Works on desktop and mobile devices

## 📁 Project Structure

```
Blockhain_Project/
├── contracts/
│   ├── CoffeeToken.sol          # ERC-20 token contract
│   ├── CoffeeNFT.sol             # ERC-721 NFT contract
│   ├── CentralPerkShop.sol       # Main shop contract
│   └── Migrations.sol            # Truffle migrations
├── migrations/
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── frontend/
│   ├── index.html                # Main HTML file
│   ├── style.css                 # Styling and animations
│   └── script.js                 # JavaScript logic and Web3 integration
├── truffle-config.js             # Truffle configuration
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MetaMask browser extension
- Truffle CLI (`npm install -g truffle`)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Blockhain_Project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install OpenZeppelin contracts:**
   ```bash
   npm install @openzeppelin/contracts
   ```

### Configuration

1. **Create a `.env` file in the root directory:**
   ```env
   MNEMONIC=your_wallet_mnemonic_phrase_here
   INFURA_PROJECT_ID=your_infura_project_id_here
   ```

2. **Update contract addresses in `frontend/script.js`:**
   After deploying contracts, update the `CONFIG` object with your deployed contract addresses:
   ```javascript
   const CONFIG = {
       COFFEE_TOKEN_ADDRESS: '0x...', // Your deployed address
       COFFEE_NFT_ADDRESS: '0x...',   // Your deployed address
       SHOP_CONTRACT_ADDRESS: '0x...', // Your deployed address
       // ... rest of config
   };
   ```

### Compiling Contracts

```bash
truffle compile
```

### Deploying Contracts

#### Local Development Network

1. **Start a local blockchain:**
   ```bash
   truffle develop
   ```

2. **In the Truffle console, run:**
   ```javascript
   migrate
   ```

#### Testnet Deployment (Sepolia)

```bash
truffle migrate --network sepolia
```

#### Testnet Deployment (Polygon Mumbai)

```bash
truffle migrate --network mumbai
```

After deployment, copy the contract addresses and update `frontend/script.js`.

### Running the Frontend

1. **Option 1: Using a local server (Python):**
   ```bash
   cd frontend
   python -m http.server 8000
   ```

2. **Option 2: Using Node.js http-server:**
   ```bash
   npm install -g http-server
   cd frontend
   http-server -p 8000
   ```

3. **Option 3: Using VS Code Live Server extension**

4. **Open in browser:**
   Navigate to `http://localhost:8000`

## 🎮 Usage

1. **Connect Wallet:**
   - Click "Connect Wallet" button
   - Approve MetaMask connection
   - Your wallet address and token balance will be displayed

2. **Buy Coffee:**
   - Click the coffee cup icon (☕) to open the menu
   - Select a coffee type (Espresso, Cappuccino, Latte, etc.)
   - Click "Buy" to purchase
   - Approve token spending if prompted
   - Watch Rachel serve the coffee and friends react!
   - A Coffee NFT will be minted to your wallet

3. **Send Tokens to Friends:**
   - In the menu, scroll to "Send Tokens to Friends"
   - Enter an amount
   - Click "Send" next to a friend's name
   - Watch them react to receiving tokens!

4. **View Your NFTs:**
   - In the menu, scroll to "My Coffee NFTs"
   - See all your purchased coffee NFTs with details

5. **Interact with Characters:**
   - Click on any character to see them react
   - Characters have idle animations when not interacting

## 🎨 Customization

### Character Images

Replace the placeholder images in `index.html` with your own character sprites:

```html
<img src="path/to/your/rachel.png" 
     alt="Rachel" 
     id="rachel-img" 
     class="character-img">
```

### Coffee Types

Modify coffee types and prices in:
- `contracts/CentralPerkShop.sol` - Update `coffeePrices` mapping
- `frontend/index.html` - Update menu items

### Colors

Modify the color palette in `frontend/style.css`:
```css
:root {
    --primary-brown: #8B4513;
    --warm-beige: #F5DEB3;
    /* ... more colors */
}
```

## 🔧 Smart Contracts

### CoffeeToken.sol
- ERC-20 token representing Central Perk Coffee Token (CPCT)
- Initial supply: 1,000,000 tokens
- Owner can mint additional tokens

### CoffeeNFT.sol
- ERC-721 NFT contract for coffee purchases
- Each coffee purchase mints a unique NFT
- Stores metadata: coffee type, timestamp, serving character

### CentralPerkShop.sol
- Main contract handling coffee purchases
- Manages token transfers and NFT minting
- Tracks purchase history

## 🧪 Testing

```bash
truffle test
```

## 📝 Notes

- **Contract Addresses**: Remember to update the contract addresses in `frontend/script.js` after deployment
- **ABI Files**: For production, use the full ABI from compiled contracts in `build/contracts/`
- **Gas Fees**: Testnet transactions require test ETH/MATIC for gas fees
- **MetaMask**: Ensure you're connected to the correct network (local, Sepolia, or Mumbai)

## 🐛 Troubleshooting

### "Contracts not initialized"
- Make sure you've updated contract addresses in `script.js`
- Refresh the page and reconnect your wallet

### "Insufficient token balance"
- You need CPCT tokens to buy coffee
- The contract deployer receives initial tokens
- Transfer tokens from deployer account or mint more

### "Transaction failed"
- Check you have enough ETH/MATIC for gas fees
- Ensure you've approved token spending
- Verify contract addresses are correct

### MetaMask not connecting
- Make sure MetaMask is installed and unlocked
- Check you're on the correct network
- Try refreshing the page

## 📄 License

MIT License - Feel free to use and modify for your projects!

## 🙏 Acknowledgments

- Inspired by the TV show "Friends" and Central Perk coffee shop
- Built with Truffle, OpenZeppelin, GSAP, and Ethers.js
- Character animations and UI design created for this project

## 🔮 Future Enhancements

- [ ] Add sound effects for coffee pouring and character interactions
- [ ] Implement character-specific NFT traits
- [ ] Add a loyalty program with special NFTs
- [ ] Create a marketplace for trading coffee NFTs
- [ ] Add more coffee types and bakery items
- [ ] Implement multiplayer features where friends can interact

---

**Enjoy your coffee at Central Perk! ☕**

