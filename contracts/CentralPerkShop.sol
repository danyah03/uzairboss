// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./CoffeeToken.sol";
import "./CoffeeNFT.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title CentralPerkShop
 * @dev Main contract for the Central Perk coffee shop dApp
 * Handles coffee purchases, token transfers, and NFT minting
 */
contract CentralPerkShop is Ownable, ReentrancyGuard {
    CoffeeToken public coffeeToken;
    CoffeeNFT public coffeeNFT;

    // Coffee prices in tokens
    mapping(string => uint256) public coffeePrices;
    
    // Character addresses (representing friends)
    mapping(string => address) public characterAddresses;

    // Purchase history
    struct Purchase {
        address buyer;
        string coffeeType;
        string servedBy;
        uint256 timestamp;
        uint256 tokenId;
    }

    Purchase[] public purchases;
    mapping(address => uint256[]) public userPurchases;

    event CoffeePurchased(
        address indexed buyer,
        string coffeeType,
        string servedBy,
        uint256 tokenId,
        uint256 price
    );

    event TokenSentToFriend(
        address indexed from,
        address indexed to,
        string friendName,
        uint256 amount
    );

    constructor(address _coffeeToken, address _coffeeNFT) Ownable(msg.sender) {
        coffeeToken = CoffeeToken(_coffeeToken);
        coffeeNFT = CoffeeNFT(_coffeeNFT);

        // Set coffee prices (in tokens, assuming 18 decimals)
        coffeePrices["Espresso"] = 10 * 10**18;
        coffeePrices["Cappuccino"] = 15 * 10**18;
        coffeePrices["Latte"] = 15 * 10**18;
        coffeePrices["Mocha"] = 18 * 10**18;
        coffeePrices["Americano"] = 12 * 10**18;
        coffeePrices["Macchiato"] = 16 * 10**18;
    }

    /**
     * @dev Set character address for a friend
     * @param characterName Name of the character
     * @param characterAddress Address representing the character
     */
    function setCharacterAddress(string memory characterName, address characterAddress) public onlyOwner {
        characterAddresses[characterName] = characterAddress;
    }

    /**
     * @dev Purchase coffee - transfers tokens and mints NFT
     * @param coffeeType Type of coffee to purchase
     * @param character Character serving the coffee (e.g., "Rachel")
     */
    function buyCoffee(string memory coffeeType, string memory character) public nonReentrant {
        require(coffeePrices[coffeeType] > 0, "Invalid coffee type");
        
        uint256 price = coffeePrices[coffeeType];
        require(coffeeToken.balanceOf(msg.sender) >= price, "Insufficient tokens");

        // Transfer tokens from buyer to contract
        coffeeToken.transferFrom(msg.sender, address(this), price);

        // Mint NFT
        string memory tokenURI = string(abi.encodePacked(
            "https://centralperk.com/nft/",
            coffeeType,
            "-",
            uint2str(block.timestamp)
        ));
        
        uint256 tokenId = coffeeNFT.mintCoffee(msg.sender, coffeeType, character, tokenURI);

        // Record purchase
        purchases.push(Purchase({
            buyer: msg.sender,
            coffeeType: coffeeType,
            servedBy: character,
            timestamp: block.timestamp,
            tokenId: tokenId
        }));
        userPurchases[msg.sender].push(purchases.length - 1);

        emit CoffeePurchased(msg.sender, coffeeType, character, tokenId, price);
    }

    /**
     * @dev Send tokens to a friend (character)
     * @param friendName Name of the friend
     * @param amount Amount of tokens to send
     */
    function sendTokensToFriend(string memory friendName, uint256 amount) public {
        address friendAddress = characterAddresses[friendName];
        require(friendAddress != address(0), "Friend address not set");
        require(coffeeToken.balanceOf(msg.sender) >= amount, "Insufficient tokens");

        coffeeToken.transferFrom(msg.sender, friendAddress, amount);

        emit TokenSentToFriend(msg.sender, friendAddress, friendName, amount);
    }

    /**
     * @dev Get user's purchase count
     * @param user Address of the user
     */
    function getUserPurchaseCount(address user) public view returns (uint256) {
        return userPurchases[user].length;
    }

    /**
     * @dev Get total purchases count
     */
    function getTotalPurchases() public view returns (uint256) {
        return purchases.length;
    }

    /**
     * @dev Withdraw tokens from contract (owner only)
     */
    function withdrawTokens() public onlyOwner {
        uint256 balance = coffeeToken.balanceOf(address(this));
        coffeeToken.transfer(owner(), balance);
    }

    /**
     * @dev Helper function to convert uint to string
     */
    function uint2str(uint256 _i) internal pure returns (string memory) {
        if (_i == 0) {
            return "0";
        }
        uint256 j = _i;
        uint256 len;
        while (j != 0) {
            len++;
            j /= 10;
        }
        bytes memory bstr = new bytes(len);
        uint256 k = len;
        while (_i != 0) {
            k = k - 1;
            uint8 temp = (48 + uint8(_i - _i / 10 * 10));
            bytes1 b1 = bytes1(temp);
            bstr[k] = b1;
            _i /= 10;
        }
        return string(bstr);
    }
}

