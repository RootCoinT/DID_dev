# 混合架构下的智能合约最小化实现

## 设计原则
- 只在链上存储关键哈希和状态
- 详细数据存储在IPFS
- 最小化Gas消耗

## 合约实现重点

### 1. DID注册合约 (最小化版本)
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MinimalDIDRegistry {
    // 只存储DID哈希到IPFS哈希的映射
    mapping(bytes32 => string) public didToIpfsHash;
    mapping(bytes32 => address) public didOwners;
    mapping(bytes32 => uint256) public didUpdatedAt;
    
    event DIDRegistered(bytes32 indexed didHash, string ipfsHash, address owner);
    event DIDUpdated(bytes32 indexed didHash, string newIpfsHash);
    
    function registerDID(
        bytes32 didHash, 
        string calldata ipfsHash
    ) external {
        require(didOwners[didHash] == address(0), "DID already exists");
        
        didToIpfsHash[didHash] = ipfsHash;
        didOwners[didHash] = msg.sender;
        didUpdatedAt[didHash] = block.timestamp;
        
        emit DIDRegistered(didHash, ipfsHash, msg.sender);
    }
    
    function updateDID(
        bytes32 didHash, 
        string calldata newIpfsHash
    ) external {
        require(didOwners[didHash] == msg.sender, "Not owner");
        
        didToIpfsHash[didHash] = newIpfsHash;
        didUpdatedAt[didHash] = block.timestamp;
        
        emit DIDUpdated(didHash, newIpfsHash);
    }
    
    function resolveDID(bytes32 didHash) external view returns (string memory) {
        return didToIpfsHash[didHash];
    }
}
```

### 2. 凭证注册合约 (最小化版本)
```solidity
contract MinimalCredentialRegistry {
    struct CredentialMeta {
        bytes32 issuerDID;
        uint256 issuedAt;
        bool exists;
    }
    
    // 只存储凭证哈希和最基本元数据
    mapping(bytes32 => CredentialMeta) public credentials;
    
    event CredentialRegistered(
        bytes32 indexed credHash, 
        bytes32 indexed issuerDID, 
        uint256 issuedAt
    );
    
    function registerCredential(
        bytes32 credHash, 
        bytes32 issuerDID
    ) external {
        require(!credentials[credHash].exists, "Credential already exists");
        
        credentials[credHash] = CredentialMeta({
            issuerDID: issuerDID,
            issuedAt: block.timestamp,
            exists: true
        });
        
        emit CredentialRegistered(credHash, issuerDID, block.timestamp);
    }
    
    function getCredentialMeta(bytes32 credHash) 
        external view returns (CredentialMeta memory) {
        return credentials[credHash];
    }
}
```

### 3. 撤销管理合约 (最小化版本)
```solidity
contract MinimalRevocationRegistry {
    mapping(bytes32 => bool) public revokedCredentials;
    mapping(bytes32 => uint256) public revocationTime;
    
    event CredentialRevoked(bytes32 indexed credHash, uint256 revokedAt);
    
    function revokeCredential(bytes32 credHash) external {
        // 这里应该添加权限检查，确保只有颁发者可以撤销
        require(!revokedCredentials[credHash], "Already revoked");
        
        revokedCredentials[credHash] = true;
        revocationTime[credHash] = block.timestamp;
        
        emit CredentialRevoked(credHash, block.timestamp);
    }
    
    function isRevoked(bytes32 credHash) external view returns (bool) {
        return revokedCredentials[credHash];
    }
    
    function getRevocationTime(bytes32 credHash) external view returns (uint256) {
        return revocationTime[credHash];
    }
}
```

## IPFS存储结构

### DID文档 (存储在IPFS)
```json
{
  "id": "did:edu:university-a",
  "publicKeys": [
    {
      "id": "did:edu:university-a#key-1",
      "type": "BLS12381G2Key2020",
      "publicKeyHex": "0x1234..."
    }
  ],
  "services": [
    {
      "id": "did:edu:university-a#credential-service",
      "type": "CredentialIssuanceService",
      "serviceEndpoint": "https://university-a.edu/credentials"
    }
  ],
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z"
}
```

### 凭证数据 (存储在IPFS，加密)
```json
{
  "id": "credential-123",
  "type": ["VerifiableCredential", "EducationCredential"],
  "issuer": "did:edu:university-a",
  "subject": "did:user:student-123",
  "credentialData": {
    // 使用用户公钥加密
    "encrypted": "0xabcdef...",
    "algorithm": "ECIES-BLS12-381"
  },
  "signature": {
    "type": "BBS+Signature2020",
    "value": "0x789abc..."
  },
  "issuanceDate": "2024-01-01T00:00:00Z"
}
```

## Gas优化策略

1. **批量操作**: 支持批量注册多个DID或凭证
2. **事件日志**: 重要信息通过事件记录，减少存储成本
3. **最小存储**: 只存储绝对必要的哈希和状态
4. **IPFS存储**: 大数据存储在IPFS，链上只存哈希

## 系统交互流程

1. **DID注册**: 
   - 用户在IPFS上传DID文档
   - 在链上注册DID哈希→IPFS哈希映射

2. **凭证颁发**:
   - 机构生成签名凭证并上传到IPFS
   - 在链上注册凭证哈希和基本元数据

3. **凭证验证**:
   - 从链上获取凭证元数据和IPFS哈希
   - 从IPFS下载完整凭证进行验证

4. **凭证撤销**:
   - 只在链上更新撤销状态
   - 验证时检查链上撤销列表 