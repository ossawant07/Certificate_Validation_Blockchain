// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract CertificateStore {
    mapping(string => string) private certificates;

    function storeCertificate(string memory certId, string memory hash) public {
        certificates[certId] = hash;
    }

    function getCertificateHash(string memory certId) public view returns (string memory) {
        return certificates[certId];
    }
}
