require("@nomicfoundation/hardhat-ethers");

module.exports = {
  solidity: "0.8.28",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: [
        "0x6cd3c1c1adabe3df89a4c39153d7a3645537a620ea95364d81fd51e3d62c20cb"
      ],
    },
  },
};
