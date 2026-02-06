const { ethers } = require("ethers");

// 1. Connect to local Hardhat blockchain
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// 2. Use Hardhat default account (already funded)
const privateKey =
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const wallet = new ethers.Wallet(privateKey, provider);

// 3. Contract details
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
  "function issueCertificate(string certId, string hash)",
  "function getCertificateHash(string certId) view returns (string)",
];

// 4. Contract instance
const contract = new ethers.Contract(contractAddress, abi, wallet);

// Function to store hash on blockchain
async function storeHashOnBlockchain(certId, hash) {
  const tx = await contract.issueCertificate(certId, hash);
  await tx.wait(); // wait till mined
  return tx.hash;  // transaction hash
}

// Function to read hash from blockchain
async function getHashFromBlockchain(certId) {
  return await contract.getCertificateHash(certId);
}

module.exports = {
  storeHashOnBlockchain,
  getHashFromBlockchain,
};
