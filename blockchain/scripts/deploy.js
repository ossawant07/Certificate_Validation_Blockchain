async function main() {
  const CertificateStore = await ethers.getContractFactory("CertificateStore");
  const contract = await CertificateStore.deploy();

  await contract.waitForDeployment();

  console.log("CertificateStore deployed to:", contract.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
