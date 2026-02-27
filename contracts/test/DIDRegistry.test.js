const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DIDRegistry", function () {
  let DIDRegistry, didRegistry, owner, other;
  const didStr = "did:ccp:7f8ca8982f6cc6e8ea087bd9457ab8024bd2";
  const did = ethers.keccak256(ethers.toUtf8Bytes(didStr));

  beforeEach(async () => {
    [owner, other] = await ethers.getSigners();
    const DIDRegistryFactory = await ethers.getContractFactory("DIDRegistry");
    didRegistry = await DIDRegistryFactory.deploy();
    await didRegistry.waitForDeployment();
  });

  function getSampleDoc() {
    return {
      context: "https://w3id.org/did/v1",
      id: didStr,
      version: 1,
      created: "2016-02-08T16:02:20Z",
      updated: "2016-02-08T16:02:20Z",
      publicKeys: [
        {
          id: `${didStr}#keys-1`,
          keyType: "Secp256k1",
          publicKeyHex: "02b97c30de767f084ce3080168ee293053ba33b235d7116a3263d29f1450936b71",
        },
        {
          id: `${didStr}#keys-2`,
          keyType: "Secp256k1",
          publicKeyHex: "e3080168ee293053ba33b235d7116a3263d29f1450936b71",
        },
      ],
      authentication: [`${didStr}#keys-1`],
      recovery: [`${didStr}#keys-2`],
      services: [
        {
          id: `${didStr}#resolver`,
          serviceType: "DIDResolve",
          serviceEndpoint: "https://did.baidu.com",
        },
      ],
      proofType: "Secp256k1",
      proofCreator: `${didStr}#keys-1`,
      signatureValue: "QNB13Y7Q9...1tzjn4w==",
    };
  }

  it("should register a DID document", async () => {
    const doc = getSampleDoc();
    await expect(didRegistry.registerDID(did, doc))
      .to.emit(didRegistry, "DIDRegistered")
      .withArgs(did, owner.address);

    const ownerAddr = await didRegistry.getOwner(did);
    expect(ownerAddr).to.equal(owner.address);
  });

  it("should allow owner to update the DID document", async () => {
    const doc = getSampleDoc();
    await didRegistry.registerDID(did, doc);

    doc.updated = "2020-01-01T00:00:00Z";
    doc.version = 2;

    await expect(didRegistry.updateDID(did, doc))
      .to.emit(didRegistry, "DIDUpdated")
      .withArgs(did);

    const updatedDoc = await didRegistry.getDIDDocument(did);
    expect(updatedDoc.version).to.equal(2);
    expect(updatedDoc.updated).to.equal("2020-01-01T00:00:00Z");
  });

  it("should reject update by non-owner", async () => {
    const doc = getSampleDoc();
    await didRegistry.registerDID(did, doc);

    doc.version = 99;

    await expect(
      didRegistry.connect(other).updateDID(did, doc)
    ).to.be.revertedWith("Not the owner of this DID");
  });

  it("should return full DID document", async () => {
    const doc = getSampleDoc();
    await didRegistry.registerDID(did, doc);

    const stored = await didRegistry.getDIDDocument(did);
    expect(stored.context).to.equal("https://w3id.org/did/v1");
    expect(stored.publicKeys.length).to.equal(2);
    expect(stored.services.length).to.equal(1);
  });
});
