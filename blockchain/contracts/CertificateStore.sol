// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateStore {
    mapping(string => string) private certHashes;

    function issueCertificate(string memory certId, string memory hash) public {
        certHashes[certId] = hash;
    }

    function getCertificateHash(string memory certId)
        public
        view
        returns (string memory)
    {
        return certHashes[certId];
    }
}
