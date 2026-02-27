const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateRegistry", function () {
  let didRegistry, certificateRegistry;
  let owner, otherUser;
  let did;

  function getSampleDoc() {
    const didStr = "did:ccp:7f8ca8982f6cc6e8ea087bd9457ab8024bd2";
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
      ],
      authentication: [`${didStr}#keys-1`],
      recovery: [`${didStr}#keys-1`],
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

  beforeEach(async function () {
    [owner, otherUser] = await ethers.getSigners();

    // Deploy DIDRegistry first
    const DIDRegistry = await ethers.getContractFactory("DIDRegistry");
    didRegistry = await DIDRegistry.deploy();
    await didRegistry.waitForDeployment();

    // Deploy CertificateRegistry with DIDRegistry address
    const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
    certificateRegistry = await CertificateRegistry.deploy(await didRegistry.getAddress());
    await certificateRegistry.waitForDeployment();

    // Compute a DID (keccak256 hash)
    const didStr = "did:ccp:7f8ca8982f6cc6e8ea087bd9457ab8024bd2";
    did = ethers.keccak256(ethers.toUtf8Bytes(didStr));

    // Register DID by owner with proper DIDDocument structure
    const doc = getSampleDoc();
    await didRegistry.connect(owner).registerDID(did, doc);
  });

  it("should allow the DID owner to add a certificate", async function () {
    const certHash = "QmCert1";
    await expect(certificateRegistry.connect(owner).addCertificate(did, certHash))
      .to.emit(certificateRegistry, "CertificateAdded")
      .withArgs(did, certHash);
  });

  it("should not allow others to add certificate to someone else's DID", async function () {
    await expect(
      certificateRegistry.connect(otherUser).addCertificate(did, "QmFake")
    ).to.be.revertedWith("Not the DID owner");
  });

  it("should return all certificates for a DID", async function () {
    await certificateRegistry.connect(owner).addCertificate(did, "QmCert1");
    await certificateRegistry.connect(owner).addCertificate(did, "QmCert2");

    const certs = await certificateRegistry.getCertificates(did);
    expect(certs).to.deep.equal(["QmCert1", "QmCert2"]);
  });

  it("should return correct certificate count", async function () {
    await certificateRegistry.connect(owner).addCertificate(did, "QmCert1");
    await certificateRegistry.connect(owner).addCertificate(did, "QmCert2");

    const count = await certificateRegistry.getCertificateCount(did);
    expect(count).to.equal(2);
  });
});
