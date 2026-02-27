// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IDIDRegistry {
    function getOwner(bytes32 did) external view returns (address);
}

contract CertificateRegistry {
    IDIDRegistry public didRegistry;

    // DID -> array of certificate hashes (e.g., IPFS CIDs)
    mapping(bytes32 => string[]) private didToCertificates;

    event CertificateAdded(bytes32 indexed did, string certHash);

    constructor(address _didRegistry) {
        didRegistry = IDIDRegistry(_didRegistry);
    }

    /// Add a certificate hash to a DID (only the DID owner can do this)
    function addCertificate(bytes32 did, string calldata certHash) external {
        require(didRegistry.getOwner(did) == msg.sender, "Not the DID owner");
        didToCertificates[did].push(certHash);
        emit CertificateAdded(did, certHash);
    }

    /// Get all certificate hashes for a DID
    function getCertificates(bytes32 did) external view returns (string[] memory) {
        return didToCertificates[did];
    }

    /// Get the count of certificates for a DID
    function getCertificateCount(bytes32 did) external view returns (uint256) {
        return didToCertificates[did].length;
    }
}
