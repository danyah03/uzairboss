// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title CoffeeNFT
 * @dev NFT contract representing coffee purchases at Central Perk
 * Each coffee purchase mints a unique NFT with metadata
 */
contract CoffeeNFT is ERC721URIStorage, ERC721Enumerable, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    // Mapping from token ID to coffee type
    mapping(uint256 => string) public coffeeTypes;
    // Mapping from token ID to purchase timestamp
    mapping(uint256 => uint256) public purchaseTimestamps;
    // Mapping from token ID to character who served it
    mapping(uint256 => string) public servedBy;

    // Coffee types available
    string[] public availableCoffeeTypes = [
        "Espresso",
        "Cappuccino",
        "Latte",
        "Mocha",
        "Americano",
        "Macchiato"
    ];

    event CoffeeMinted(address indexed to, uint256 indexed tokenId, string coffeeType, string servedBy);

    constructor() ERC721("Central Perk Coffee", "CPC") Ownable(msg.sender) {}

    // Override required functions for multiple inheritance
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal override(ERC721, ERC721Enumerable) {
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721Enumerable)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    /**
     * @dev Mint a coffee NFT
     * @param to Address to receive the NFT
     * @param coffeeType Type of coffee purchased
     * @param character Character who served the coffee (e.g., "Rachel")
     * @param tokenURI Metadata URI for the NFT
     */
    function mintCoffee(
        address to,
        string memory coffeeType,
        string memory character,
        string memory tokenURI
    ) public onlyOwner returns (uint256) {
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();

        _mint(to, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        
        coffeeTypes[newTokenId] = coffeeType;
        purchaseTimestamps[newTokenId] = block.timestamp;
        servedBy[newTokenId] = character;

        emit CoffeeMinted(to, newTokenId, coffeeType, character);

        return newTokenId;
    }

    /**
     * @dev Get total number of coffees minted
     */
    function totalSupply() public view returns (uint256) {
        return _tokenIds.current();
    }

    /**
     * @dev Get coffee details for a token
     */
    function getCoffeeDetails(uint256 tokenId) public view returns (
        string memory coffeeType,
        uint256 timestamp,
        string memory character
    ) {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        return (coffeeTypes[tokenId], purchaseTimestamps[tokenId], servedBy[tokenId]);
    }
}

