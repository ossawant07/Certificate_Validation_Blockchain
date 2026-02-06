const hre = require("hardhat");

async function main() {
  const CertificateStore = await hre.ethers.getContractFactory("CertificateStore");
  const cert = await CertificateStore.deploy();
  await cert.waitForDeployment();

  console.log("CertificateStore deployed to:", await cert.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
