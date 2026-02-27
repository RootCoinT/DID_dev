// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DIDRegistry {
    struct PublicKey {
        string id;
        string keyType;
        string publicKeyHex;
    }

    struct Service {
        string id;
        string serviceType;
        string serviceEndpoint;
    }

    struct DIDDocument {
        string context;
        string id;
        uint256 version;
        string created;
        string updated;
        PublicKey[] publicKeys;
        string[] authentication;
        string[] recovery;
        Service[] services;
        string proofType;
        string proofCreator;
        string signatureValue;
    }

    // DID → DID Document
    mapping(bytes32 => DIDDocument) private didDocuments;

    // DID → owner
    mapping(bytes32 => address) private didOwners;

    // Events
    event DIDRegistered(bytes32 indexed did, address owner);
    event DIDUpdated(bytes32 indexed did);

    /// Register a new DID with its full document
    function registerDID(bytes32 did, DIDDocument calldata doc) external {
        require(didOwners[did] == address(0), "DID already registered");
        didOwners[did] = msg.sender;
        _storeDIDDocument(did, doc);
        emit DIDRegistered(did, msg.sender);
    }

    /// Update an existing DID Document
    function updateDID(bytes32 did, DIDDocument calldata doc) external {
        require(didOwners[did] == msg.sender, "Not the owner of this DID");
        _storeDIDDocument(did, doc);
        emit DIDUpdated(did);
    }

    /// Get owner of a DID
    function getOwner(bytes32 did) external view returns (address) {
        return didOwners[did];
    }

    /// Get DID Document
    function getDIDDocument(bytes32 did) external view returns (DIDDocument memory) {
        return didDocuments[did];
    }

    /// Internal storage logic
    function _storeDIDDocument(bytes32 did, DIDDocument calldata doc) internal {
        DIDDocument storage target = didDocuments[did];

        target.context = doc.context;
        target.id = doc.id;
        target.version = doc.version;
        target.created = doc.created;
        target.updated = doc.updated;
        delete target.publicKeys;
        delete target.authentication;
        delete target.recovery;
        delete target.services;

        for (uint i = 0; i < doc.publicKeys.length; i++) {
            target.publicKeys.push(doc.publicKeys[i]);
        }
        for (uint i = 0; i < doc.authentication.length; i++) {
            target.authentication.push(doc.authentication[i]);
        }
        for (uint i = 0; i < doc.recovery.length; i++) {
            target.recovery.push(doc.recovery[i]);
        }
        for (uint i = 0; i < doc.services.length; i++) {
            target.services.push(doc.services[i]);
        }

        target.proofType = doc.proofType;
        target.proofCreator = doc.proofCreator;
        target.signatureValue = doc.signatureValue;
    }
}
