const { ethers } = require("ethers");

// Ganache RPC
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:7545");

// 🔴 PASTE THE ADDRESS YOU JUST GOT
const contractAddress = "0xccd3F08A3cAe72695A96f40dcF961Bd2E631C2BD";

// ABI (must match your smart contract)
const abi = [
  "function storeCertificate(string certId, string hash)",
  "function getCertificateHash(string certId) view returns (string)"
];

// 🔴 PASTE SAME PRIVATE KEY YOU USED IN HARDHAT (Ganache account 0)
const privateKey = "0x6cd3c1c1adabe3df89a4c39153d7a3645537a620ea95364d81fd51e3d62c20cb";

const wallet = new ethers.Wallet(privateKey, provider);
const contract = new ethers.Contract(contractAddress, abi, wallet);

// Store hash on blockchain
async function storeHashOnBlockchain(certId, hash) {
  const tx = await contract.storeCertificate(certId, hash);
  await tx.wait();
  return tx.hash;
}

// Read hash from blockchain (SAFE)
async function getHashFromBlockchain(certId) {
  try {
    const hash = await contract.getCertificateHash(certId);
    if (!hash || hash === "") return null;
    return hash;
  } catch (err) {
    console.error("Blockchain read error:", err.message);
    return null;
  }
}

module.exports = {
  storeHashOnBlockchain,
  getHashFromBlockchain,
};
