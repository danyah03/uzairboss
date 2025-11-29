const CoffeeToken = artifacts.require("CoffeeToken");
const CoffeeNFT = artifacts.require("CoffeeNFT");
const CentralPerkShop = artifacts.require("CentralPerkShop");

module.exports = async function (deployer, network, accounts) {
  // Deploy CoffeeToken
  await deployer.deploy(CoffeeToken);
  const coffeeToken = await CoffeeToken.deployed();

  // Deploy CoffeeNFT
  await deployer.deploy(CoffeeNFT);
  const coffeeNFT = await CoffeeNFT.deployed();

  // Deploy CentralPerkShop with token and NFT addresses
  await deployer.deploy(CentralPerkShop, coffeeToken.address, coffeeNFT.address);
  const centralPerkShop = await CentralPerkShop.deployed();

  // Transfer ownership of CoffeeToken and CoffeeNFT to CentralPerkShop
  await coffeeToken.transferOwnership(centralPerkShop.address);
  await coffeeNFT.transferOwnership(centralPerkShop.address);

  console.log("CoffeeToken deployed at:", coffeeToken.address);
  console.log("CoffeeNFT deployed at:", coffeeNFT.address);
  console.log("CentralPerkShop deployed at:", centralPerkShop.address);
};

