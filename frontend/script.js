/**
 * Central Perk Coffee Shop dApp
 * Detailed Scene with Full Interactions
 * 
 * This script handles:
 * - Wallet connection (MetaMask)
 * - Smart contract interactions
 * - Character animations using GSAP
 * - Coffee purchases and NFT minting
 * - Brewing station interactions
 * - Singing corner interactions
 * - Scene animations and particle effects
 */

// ============================================
// Configuration
// ============================================
const CONFIG = {

    COFFEE_TOKEN_ADDRESS: '0xd9145CCE52D386f254917e481eB44e9943F39138', // 
    COFFEE_NFT_ADDRESS: '0xf8e81D47203A594245E36C48e151709F0C19fBe8',   // 
    SHOP_CONTRACT_ADDRESS: '0xD7ACd2a9FD159E69Bb102A1ca21C9a3e3A5F771B', // 
    
    // ABI definitions (simplified - use full ABIs from compiled contracts)
    COFFEE_TOKEN_ABI: 
       [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "approve",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "recipients",
				"type": "address[]"
			},
			{
				"internalType": "uint256[]",
				"name": "amounts",
				"type": "uint256[]"
			}
		],
		"name": "batchMint",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "allowance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			}
		],
		"name": "ERC20InsufficientAllowance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "balance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			}
		],
		"name": "ERC20InsufficientBalance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "approver",
				"type": "address"
			}
		],
		"name": "ERC20InvalidApprover",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			}
		],
		"name": "ERC20InvalidReceiver",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "ERC20InvalidSender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			}
		],
		"name": "ERC20InvalidSpender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "spender",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "Approval",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "mint",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "transfer",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "Transfer",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "transferFrom",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "spender",
				"type": "address"
			}
		],
		"name": "allowance",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "balanceOf",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "decimals",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "name",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "symbol",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalSupply",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
    ],
    
    COFFEE_NFT_ABI:[
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "approve",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "ERC721IncorrectOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ERC721InsufficientApproval",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "approver",
				"type": "address"
			}
		],
		"name": "ERC721InvalidApprover",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "ERC721InvalidOperator",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "ERC721InvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			}
		],
		"name": "ERC721InvalidReceiver",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "ERC721InvalidSender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ERC721NonexistentToken",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "coffeeType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "character",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "metadataURI",
				"type": "string"
			}
		],
		"name": "mintCoffee",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "approved",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "Approval",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "ApprovalForAll",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "safeTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "safeTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "setApprovalForAll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "Transfer",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "transferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "balanceOf",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "coffeeTypes",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "getApproved",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "isApprovedForAll",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "name",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ownerOf",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "purchaseTimestamps",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "servedBy",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes4",
				"name": "interfaceId",
				"type": "bytes4"
			}
		],
		"name": "supportsInterface",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "symbol",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "index",
				"type": "uint256"
			}
		],
		"name": "tokenByIndex",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "index",
				"type": "uint256"
			}
		],
		"name": "tokenOfOwnerByIndex",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "tokenURI",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalSupply",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
],
    
    SHOP_CONTRACT_ABI:[
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "coffeeType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "character",
				"type": "string"
			}
		],
		"name": "buyCoffee",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_coffeeToken",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_coffeeNFT",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ReentrancyGuardReentrantCall",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "coffeeType",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "servedBy",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			}
		],
		"name": "CoffeePurchased",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "friendName",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "sendTokensToFriend",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "characterName",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "characterAddress",
				"type": "address"
			}
		],
		"name": "setCharacterAddress",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "friendName",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "TokenSentToFriend",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdrawTokens",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"name": "characterAddresses",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "coffeeNFT",
		"outputs": [
			{
				"internalType": "contract CoffeeNFT",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"name": "coffeePrices",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "coffeeToken",
		"outputs": [
			{
				"internalType": "contract CoffeeToken",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getTotalPurchases",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getUserPurchaseCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "purchases",
		"outputs": [
			{
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "coffeeType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "servedBy",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userPurchases",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
};

// ============================================
// Global State
// ============================================
let provider = null;
let signer = null;
let coffeeTokenContract = null;
let coffeeNFTContract = null;
let shopContract = null;
let userAddress = null;
let isBrewing = false;
let isPerforming = false;

// Character names mapping
const CHARACTERS = {
    RACHEL: 'Rachel',
    PHOEBE: 'Phoebe',
    ROSS: 'Ross',
    JOEY: 'Joey',
    CHANDLER: 'Chandler',
    MONICA: 'Monica'
};

// ============================================
// DOM Elements
// ============================================
const elements = {
    connectWalletBtn: document.getElementById('connectWallet'),
    walletInfo: document.getElementById('walletInfo'),
    walletAddress: document.getElementById('walletAddress'),
    tokenBalance: document.getElementById('tokenBalance'),
    openMenuBtn: document.getElementById('openMenu'),
    openNFTPortalBtn: document.getElementById('openNFTPortal'),
    closeMenuBtn: document.getElementById('closeMenu'),
    menuPanel: document.getElementById('menuPanel'),
    buyButtons: document.querySelectorAll('.btn-buy'),
    nftList: document.getElementById('nftList'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    // Scene elements
    brewingStation: document.getElementById('brewingStation'),
    cashRegister: document.getElementById('cashRegister'),
    servingArea: document.getElementById('servingArea'),
    nftPortal: document.getElementById('nftPortal'),
    singingCorner: document.getElementById('singingCorner'),
    tipJar: document.getElementById('tipJar'),
    requestPerformanceBtn: document.getElementById('requestPerformance'),
    tipJarBtn: document.getElementById('tipJarBtn'),
    tipAmount: document.getElementById('tipAmount'),
    jarCroissants: document.getElementById('jarCroissants'),
    jarMuffins: document.getElementById('jarMuffins'),
    // Character elements
    charRelaxed: document.getElementById('charRelaxed'),
    charConversational: document.getElementById('charConversational'),
    charHunched: document.getElementById('charHunched'),
    charCrossleg: document.getElementById('charCrossleg'),
    charStanding: document.getElementById('charStanding')
};

// ============================================
// Utility Functions
// ============================================

/**
 * Show toast notification
 */
function showToast(message, duration = 3000) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.remove('hidden');
    
    setTimeout(() => {
        elements.toast.classList.add('hidden');
    }, duration);
}

/**
 * Show/hide loading overlay
 */
function setLoading(show) {
    if (show) {
        elements.loadingOverlay.classList.remove('hidden');
    } else {
        elements.loadingOverlay.classList.add('hidden');
    }
}

/**
 * Format address for display
 */
function formatAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Format token amount
 */
function formatTokenAmount(amount, decimals = 18) {
    return (parseFloat(amount) / Math.pow(10, decimals)).toFixed(2);
}

/**
 * Check if MetaMask is installed
 */
function checkMetaMask() {
    if (typeof window.ethereum === 'undefined') {
        showToast('Please install MetaMask to use this dApp!', 5000);
        return false;
    }
    return true;
}

// ============================================
// Wallet Connection
// ============================================

/**
 * Connect to MetaMask wallet
 */
async function connectWallet() {
    if (!checkMetaMask()) return;

    try {
        setLoading(true);
        
        // Request account access
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });

        if (accounts.length === 0) {
            throw new Error('No accounts found');
        }

        userAddress = accounts[0];
        console.log("Connected account:", userAddress);

        // Initialize provider and signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        // Ensure signer is ready
        const signerAddress = await signer.getAddress();
        console.log("Signer ready:", signerAddress);

        // Initialize contracts
        await initializeContracts();

        // Verify contracts
        if (!coffeeTokenContract || !coffeeNFTContract || !shopContract) {
            throw new Error("One or more contracts failed to initialize");
        }

        console.log("Contracts initialized successfully:");
        console.log("CoffeeToken:", coffeeTokenContract.address);
        console.log("CoffeeNFT:", coffeeNFTContract.address);
        console.log("ShopContract:", shopContract.address);

        // Update UI
        updateWalletUI();
        await updateTokenBalance();
        await loadUserNFTs();

        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountChange);

        showToast('Wallet connected successfully!');
        celebrateConnection();

    } catch (error) {
        console.error('Error connecting wallet:', error);
        showToast('Failed to connect wallet: ' + error.message);
    } finally {
        setLoading(false);
    }
}

/**
 * Handle account change
 */
function handleAccountChange(accounts) {
    if (accounts.length === 0) {
        disconnectWallet();
    } else {
        userAddress = accounts[0];
        updateWalletUI();
        updateTokenBalance();
        loadUserNFTs();
    }
}

/**
 * Disconnect wallet
 */
function disconnectWallet() {
    userAddress = null;
    provider = null;
    signer = null;
    coffeeTokenContract = null;
    coffeeNFTContract = null;
    shopContract = null;
    
    elements.walletInfo.classList.add('hidden');
    elements.connectWalletBtn.textContent = 'Connect Wallet';
    elements.connectWalletBtn.disabled = false;
    elements.nftList.innerHTML = '<p class="no-nfts">No coffee NFTs yet. Buy a coffee to get started!</p>';
}

/**
 * Update wallet UI
 */
function updateWalletUI() {
    if (userAddress) {
        elements.walletAddress.textContent = formatAddress(userAddress);
        elements.walletInfo.classList.remove('hidden');
        elements.connectWalletBtn.textContent = 'Connected';
        elements.connectWalletBtn.disabled = true;
    }
}

/**
 * Initialize smart contracts
 */
async function initializeContracts() {
    if (!signer) {
        throw new Error("Signer not initialized. Connect wallet first.");
    }

    try {
        // Initialize CoffeeToken contract
        coffeeTokenContract = new ethers.Contract(
            CONFIG.COFFEE_TOKEN_ADDRESS,
            CONFIG.COFFEE_TOKEN_ABI,
            signer
        );

        // Optional: test call to verify contract exists
        await coffeeTokenContract.name(); // assuming ERC20 has a name() function

        // Initialize CoffeeNFT contract
        coffeeNFTContract = new ethers.Contract(
            CONFIG.COFFEE_NFT_ADDRESS,
            CONFIG.COFFEE_NFT_ABI,
            signer
        );

        // Optional: test call to verify contract exists
        await coffeeNFTContract.totalSupply(); // assuming ERC721 has totalSupply()

        // Initialize CentralPerkShop contract
        shopContract = new ethers.Contract(
            CONFIG.SHOP_CONTRACT_ADDRESS,
            CONFIG.SHOP_CONTRACT_ABI,
            signer
        );

        // Optional: test call to verify contract exists
        await shopContract.getShopName(); // replace with a real read function

        console.log("All contracts initialized successfully!");

    } catch (error) {
        console.error("Error initializing contracts:", error);
        throw new Error("Failed to initialize contracts. Check addresses, ABIs, and network.");
    }
}

/**
 * Update token balance display
 */
async function updateTokenBalance() {
    if (!coffeeTokenContract || !userAddress) return;

    try {
        const balance = await coffeeTokenContract.balanceOf(userAddress);
        const decimals = await coffeeTokenContract.decimals();
        const formattedBalance = formatTokenAmount(balance.toString(), decimals);
        elements.tokenBalance.textContent = `Balance: ${formattedBalance} CPT`;
    } catch (error) {
        console.error('Error updating token balance:', error);
    }
}

// ============================================
// Coffee Purchase & Brewing
// ============================================

/**
 * Handle coffee purchase/brewing
 */
async function buyCoffee(coffeeType) {
    if (!userAddress) {
        showToast('Please connect your wallet first!');
        return;
    }

    if (!shopContract || !coffeeTokenContract) {
        showToast('Contracts not initialized. Please refresh and reconnect.');
        return;
    }

    if (isBrewing) {
        showToast('Already brewing! Please wait...');
        return;
    }

    try {
        setLoading(true);
        isBrewing = true;

        // Start brewing animation
        startBrewingAnimation();

        // Get coffee price
        const price = await shopContract.coffeePrices(coffeeType);
        
        // Check balance
        const balance = await coffeeTokenContract.balanceOf(userAddress);
        if (balance.lt(price)) {
            throw new Error('Insufficient token balance');
        }

        // Check allowance
        const allowance = await coffeeTokenContract.allowance(
            userAddress,
            CONFIG.SHOP_CONTRACT_ADDRESS
        );

        // Approve if needed
        if (allowance.lt(price)) {
            showToast('Approving tokens...');
            const approveTx = await coffeeTokenContract.approve(
                CONFIG.SHOP_CONTRACT_ADDRESS,
                ethers.constants.MaxUint256
            );
            await approveTx.wait();
        }

        // Trigger serving animation
        animateServing();

        // Buy coffee
        showToast('Brewing your coffee...');
        const tx = await shopContract.buyCoffee(coffeeType, CHARACTERS.RACHEL);
        
        showToast('Transaction sent! Waiting for confirmation...');
        const receipt = await tx.wait();

        // Get the minted NFT token ID from events
        const purchaseEvent = receipt.events?.find(
            e => e.event === 'CoffeePurchased'
        );
        
        if (purchaseEvent) {
            const tokenId = purchaseEvent.args.tokenId;
            showToast(`Coffee brewed! NFT #${tokenId.toString()} minted! 🎉`);
            
            // Trigger NFT portal glow
            animateNFTPortalGlow();
        } else {
            showToast('Coffee brewed successfully!');
        }

        // Update UI
        await updateTokenBalance();
        await loadUserNFTs();

        // Celebrate with characters
        animateCharacterCelebration();

    } catch (error) {
        console.error('Error purchasing coffee:', error);
        showToast('Brewing failed: ' + (error.message || 'Unknown error'));
    } finally {
        setLoading(false);
        isBrewing = false;
        stopBrewingAnimation();
    }
}

/**
 * Start brewing animation
 */
function startBrewingAnimation() {
    elements.brewingStation.classList.add('brewing-active');
    
    // Enhanced steam animation
    const steamPuffs = elements.brewingStation.querySelectorAll('.steam-puff');
    steamPuffs.forEach((puff, index) => {
        gsap.to(puff, {
            opacity: 1,
            y: -80,
            scale: 1.5,
            duration: 2,
            repeat: -1,
            ease: 'power1.out',
            delay: index * 0.3
        });
    });

    // Drip animation
    createDripParticles();
    
    // Register ding
    elements.cashRegister.classList.add('active');
    setTimeout(() => {
        elements.cashRegister.classList.remove('active');
    }, 500);
}

/**
 * Stop brewing animation
 */
function stopBrewingAnimation() {
    elements.brewingStation.classList.remove('brewing-active');
    const steamPuffs = elements.brewingStation.querySelectorAll('.steam-puff');
    steamPuffs.forEach(puff => {
        gsap.killTweensOf(puff);
    });
}

/**
 * Create drip particles
 */
function createDripParticles() {
    const dripArea = elements.brewingStation.querySelector('.coffee-drip-area');
    const dripCount = 5;
    
    for (let i = 0; i < dripCount; i++) {
        setTimeout(() => {
            const drip = document.createElement('div');
            drip.className = 'drip-particles';
            drip.style.left = `${20 + Math.random() * 20}px`;
            dripArea.appendChild(drip);
            
            gsap.to(drip, {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power1.in',
                onComplete: () => drip.remove()
            });
        }, i * 200);
    }
}

/**
 * Animate serving area
 */
function animateServing() {
    elements.servingArea.classList.add('serving-active');
    
    const servingHand = elements.servingArea.querySelector('.serving-hand');
    const servingCup = elements.servingArea.querySelector('.serving-cup');
    
    // Hand motion
    gsap.to(servingHand, {
        x: 40,
        y: -30,
        rotation: 15,
        duration: 0.5,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
    });
    
    // Cup slide
    gsap.to(servingCup, {
        x: 50,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => {
            gsap.set(servingCup, { x: 0 });
        }
    });
    
    setTimeout(() => {
        elements.servingArea.classList.remove('serving-active');
    }, 2000);
}

/**
 * Buy bakery item
 */
async function buyBakeryItem(itemName, price) {
    if (!userAddress) {
        showToast('Please connect your wallet first!');
        return;
    }

    // Animate jar sparkles
    const jar = itemName === 'Croissant' ? elements.jarCroissants : elements.jarMuffins;
    const sparkles = jar.querySelector('.jar-sparkles');
    
    sparkles.classList.add('active');
    setTimeout(() => {
        sparkles.classList.remove('active');
    }, 1000);

    // Character reactions
    animateCharacterCelebration();
    
    showToast(`${itemName} purchased! Enjoy! 🥐`);
}

// ============================================
// NFT Portal & Minting
// ============================================

/**
 * Animate NFT portal glow
 */
function animateNFTPortalGlow() {
    const portal = elements.nftPortal;
    const glow = portal.querySelector('.sign-glow');
    
    gsap.to(glow, {
        scale: 1.5,
        opacity: 1,
        duration: 0.5,
        yoyo: true,
        repeat: 3,
        ease: 'power2.inOut'
    });
    
    // Cup steam animation
    const steamLines = portal.querySelectorAll('.cup-steam-line');
    steamLines.forEach((line, index) => {
        gsap.to(line, {
            y: -30,
            opacity: 1,
            duration: 1,
            repeat: 2,
            ease: 'power1.out',
            delay: index * 0.2
        });
    });
}

/**
 * Open NFT portal
 */
function openNFTPortal() {
    if (!userAddress) {
        showToast('Connect wallet to mint NFTs!');
        return;
    }
    
    // Animate portal activation
    animateNFTPortalGlow();
    
    // Open menu to NFT section
    elements.menuPanel.classList.add('open');
    
    // Scroll to NFT list
    setTimeout(() => {
        const nftSection = elements.nftList.closest('.menu-section');
        nftSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// ============================================
// Singing Corner
// ============================================

/**
 * Request performance
 */
function requestPerformance() {
    if (isPerforming) {
        showToast('Performance already in progress!');
        return;
    }

    isPerforming = true;
    showToast('Performance starting! 🎤');
    
    // Enhanced spotlight
    const spotlight = elements.singingCorner.querySelector('.spotlight-beam');
    gsap.to(spotlight, {
        opacity: 1,
        scale: 1.3,
        duration: 0.5,
        yoyo: true,
        repeat: 5,
        ease: 'power2.inOut'
    });
    
    // Microphone glow
    const micGlow = elements.singingCorner.querySelector('.mic-glow');
    gsap.to(micGlow, {
        scale: 1.5,
        opacity: 1,
        duration: 0.3,
        yoyo: true,
        repeat: 10,
        ease: 'power2.inOut'
    });
    
    // Music notes animation
    const notes = elements.singingCorner.querySelectorAll('.music-note');
    notes.forEach((note, index) => {
        gsap.to(note, {
            y: -50,
            rotation: 360,
            opacity: 1,
            duration: 2,
            repeat: 3,
            ease: 'power1.out',
            delay: index * 0.3
        });
    });
    
    // Character reactions
    animateCharacterCelebration();
    
    setTimeout(() => {
        isPerforming = false;
        showToast('What a performance! 🎉');
    }, 8000);
}

/**
 * Tip jar interaction
 */
async function tipJarInteraction() {
    if (!userAddress) {
        showToast('Connect wallet to tip!');
        return;
    }

    const amount = parseFloat(elements.tipAmount.value);
    if (!amount || amount <= 0) {
        showToast('Please enter a valid tip amount');
        return;
    }

    if (!coffeeTokenContract) {
        showToast('Contracts not initialized.');
        return;
    }

    try {
        setLoading(true);
        
        const amountWei = ethers.utils.parseUnits(amount.toString(), 18);
        const balance = await coffeeTokenContract.balanceOf(userAddress);
        
        if (balance.lt(amountWei)) {
            throw new Error('Insufficient balance');
        }

        // Animate tip jar
        const tipJar = elements.tipJar;
        const tokens = tipJar.querySelectorAll('.token-coin');
        
        // Add new coin animation
        const newCoin = document.createElement('div');
        newCoin.className = 'token-coin';
        newCoin.style.position = 'absolute';
        newCoin.style.top = '0';
        newCoin.style.left = '50%';
        tipJar.querySelector('.jar-tokens').appendChild(newCoin);
        
        gsap.to(newCoin, {
            y: 20,
            duration: 0.5,
            ease: 'bounce.out'
        });
        
        // Sparkle effect
        const jarGlass = tipJar.querySelector('.jar-glass-tip');
        gsap.to(jarGlass, {
            boxShadow: '0 0 20px rgba(230, 184, 120, 0.8)',
            duration: 0.3,
            yoyo: true,
            repeat: 1
        });
        
        showToast(`Tip of ${amount} CPT added! Thank you! 💝`);
        
        await updateTokenBalance();
        elements.tipAmount.value = '';
        
    } catch (error) {
        console.error('Error tipping:', error);
        showToast('Tip failed: ' + error.message);
    } finally {
        setLoading(false);
    }
}

// ============================================
// Character Interactions
// ============================================

/**
 * Celebrate connection
 */
function celebrateConnection() {
    const characters = [
        elements.charRelaxed,
        elements.charConversational,
        elements.charHunched,
        elements.charCrossleg,
        elements.charStanding
    ];
    
    characters.forEach((char, index) => {
        setTimeout(() => {
            gsap.to(char, {
                scale: 1.2,
                rotation: 5,
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
        }, index * 100);
    });
}

/**
 * Animate character celebration
 */
function animateCharacterCelebration() {
    const characters = [
        elements.charRelaxed,
        elements.charConversational,
        elements.charHunched,
        elements.charCrossleg,
        elements.charStanding
    ];
    
    characters.forEach((char, index) => {
        setTimeout(() => {
            char.classList.add('character-celebrate');
            
            // GSAP animation
            gsap.to(char, {
                scale: 1.3,
                rotation: 10,
                y: -10,
                duration: 0.5,
                yoyo: true,
                repeat: 1,
                ease: 'elastic.out(1, 0.5)',
                onComplete: () => {
                    char.classList.remove('character-celebrate');
                }
            });
        }, index * 150);
    });
}

/**
 * Initialize character click handlers
 */
function initCharacterInteractions() {
    const characters = [
        { el: elements.charRelaxed, name: 'Relaxed Friend' },
        { el: elements.charConversational, name: 'Conversational Friend' },
        { el: elements.charHunched, name: 'Listening Friend' },
        { el: elements.charCrossleg, name: 'Cross-legged Friend' },
        { el: elements.charStanding, name: 'Standing Friend' }
    ];
    
    characters.forEach(({ el, name }) => {
        if (el) {
            el.addEventListener('click', () => {
                // Bounce animation
                gsap.to(el, {
                    scale: 1.2,
                    rotation: 5,
                    duration: 0.2,
                    yoyo: true,
                    repeat: 1,
                    ease: 'power2.inOut'
                });
                
                showToast(`${name} says "Hey! 👋"`);
            });
        }
    });
}

// ============================================
// NFT Management
// ============================================

/**
 * Load user's coffee NFTs
 */
async function loadUserNFTs() {
    if (!coffeeNFTContract || !userAddress) return;

    try {
        const balance = await coffeeNFTContract.balanceOf(userAddress);
        
        if (balance.toString() === '0') {
            elements.nftList.innerHTML = '<p class="no-nfts">No coffee NFTs yet. Buy a coffee to get started!</p>';
            return;
        }

        // Get all token IDs owned by user
        const tokenIds = [];
        for (let i = 0; i < balance; i++) {
            try {
                const tokenId = await coffeeNFTContract.tokenOfOwnerByIndex(userAddress, i);
                tokenIds.push(tokenId);
            } catch (error) {
                console.error(`Error getting token ${i}:`, error);
            }
        }

        // Get details for each NFT
        const nftItems = [];
        for (const tokenId of tokenIds) {
            try {
                const details = await coffeeNFTContract.getCoffeeDetails(tokenId);
                const [coffeeType, timestamp, character] = details;
                
                nftItems.push({
                    tokenId: tokenId.toString(),
                    coffeeType,
                    timestamp: new Date(parseInt(timestamp) * 1000).toLocaleDateString(),
                    character
                });
            } catch (error) {
                console.error(`Error getting details for token ${tokenId}:`, error);
            }
        }

        // Display NFTs
        if (nftItems.length === 0) {
            elements.nftList.innerHTML = '<p class="no-nfts">Loading NFTs...</p>';
            return;
        }

        elements.nftList.innerHTML = nftItems.map(nft => `
            <div class="nft-item">
                <h4>☕ ${nft.coffeeType}</h4>
                <p><strong>Token ID:</strong> #${nft.tokenId}</p>
                <p><strong>Served by:</strong> ${nft.character}</p>
                <p><strong>Date:</strong> ${nft.timestamp}</p>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error loading NFTs:', error);
        elements.nftList.innerHTML = '<p class="no-nfts">Error loading NFTs</p>';
    }
}

// ============================================
// Menu Management
// ============================================

/**
 * Initialize menu handlers
 */
function initMenuHandlers() {
    // Open menu
    elements.openMenuBtn.addEventListener('click', () => {
        elements.menuPanel.classList.add('open');
    });

    // Close menu
    elements.closeMenuBtn.addEventListener('click', () => {
        elements.menuPanel.classList.remove('open');
    });

    // NFT Portal button
    elements.openNFTPortalBtn.addEventListener('click', openNFTPortal);

    // Buy coffee buttons
    elements.buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const coffeeType = btn.getAttribute('data-coffee');
            const itemType = btn.getAttribute('data-item');
            
            if (coffeeType) {
                buyCoffee(coffeeType);
            } else if (itemType) {
                const menuItem = btn.closest('.menu-item');
                const price = parseFloat(menuItem.getAttribute('data-price'));
                buyBakeryItem(itemType, price);
            }
        });
    });

    // Singing corner buttons
    if (elements.requestPerformanceBtn) {
        elements.requestPerformanceBtn.addEventListener('click', requestPerformance);
    }
    
    if (elements.tipJarBtn) {
        elements.tipJarBtn.addEventListener('click', tipJarInteraction);
    }
}

// ============================================
// Scene Interactions
// ============================================

/**
 * Initialize scene element interactions
 */
function initSceneInteractions() {
    // Brewing station click
    if (elements.brewingStation) {
        elements.brewingStation.addEventListener('click', () => {
            if (!userAddress) {
                showToast('Connect wallet to brew coffee!');
                return;
            }
            elements.menuPanel.classList.add('open');
            showToast('Select a coffee to brew!');
        });
    }

    // Cash register click
    if (elements.cashRegister) {
        elements.cashRegister.addEventListener('click', () => {
            elements.cashRegister.classList.add('active');
            showToast('🔔 Order placed!');
            setTimeout(() => {
                elements.cashRegister.classList.remove('active');
            }, 500);
        });
    }

    // Singing corner click
    if (elements.singingCorner) {
        elements.singingCorner.addEventListener('click', () => {
            if (!isPerforming) {
                requestPerformance();
            }
        });
    }

    // Tip jar click
    if (elements.tipJar) {
        elements.tipJar.addEventListener('click', () => {
            elements.menuPanel.classList.add('open');
            if (elements.tipAmount) {
                setTimeout(() => {
                    elements.tipAmount.focus();
                }, 300);
            }
        });
    }

    // Pastry jar clicks
    if (elements.jarCroissants) {
        elements.jarCroissants.addEventListener('click', () => {
            showToast('Click "Buy" in menu to purchase croissants!');
        });
    }

    if (elements.jarMuffins) {
        elements.jarMuffins.addEventListener('click', () => {
            showToast('Click "Buy" in menu to purchase muffins!');
        });
    }
}

// ============================================
// Idle Animations
// ============================================

/**
 * Initialize continuous idle animations
 */
function initIdleAnimations() {
    // Character breathing animations
    const characters = [
        elements.charRelaxed,
        elements.charConversational,
        elements.charHunched,
        elements.charCrossleg,
        elements.charStanding
    ];

    characters.forEach((char, index) => {
        if (char) {
            const charBody = char.querySelector('.char-torso');
            if (charBody) {
                gsap.to(charBody, {
                    y: 2,
                    duration: 2 + Math.random() * 1,
                    yoyo: true,
                    repeat: -1,
                    ease: 'sine.inOut',
                    delay: index * 0.3
                });
            }
        }
    });

    // Steam particles continuous animation
    const steamParticles = document.querySelectorAll('.steam-particle');
    steamParticles.forEach((particle, index) => {
        gsap.to(particle, {
            y: -100,
            opacity: 0,
            duration: 4,
            repeat: -1,
            ease: 'power1.out',
            delay: index * 1
        });
    });

    // Lamp flickering
    const lampGlows = document.querySelectorAll('.lamp-glow');
    lampGlows.forEach((glow, index) => {
        gsap.to(glow, {
            opacity: 0.7,
            duration: 2 + Math.random(),
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
            delay: index * 0.5
        });
    });
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize the application
 */
function init() {
    // Check if MetaMask is available
    if (typeof window.ethereum !== 'undefined') {
        // Check if already connected
        window.ethereum.request({ method: 'eth_accounts' })
            .then(accounts => {
                if (accounts.length > 0) {
                    connectWallet();
                }
            })
            .catch(console.error);
    }

    // Event listeners
    elements.connectWalletBtn.addEventListener('click', connectWallet);
    
    // Initialize handlers
    initMenuHandlers();
    initCharacterInteractions();
    initSceneInteractions();
    initIdleAnimations();

    // Show welcome message
    setTimeout(() => {
        showToast('Welcome to Central Perk! ☕ Connect your wallet to get started.');
    }, 1000);
}

// ============================================
// Start Application
// ============================================
document.addEventListener('DOMContentLoaded', init);

// Export for debugging
window.dApp = {
    connectWallet,
    buyCoffee,
    buyBakeryItem,
    updateTokenBalance,
    loadUserNFTs,
    requestPerformance,
    tipJarInteraction
};
