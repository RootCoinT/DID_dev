# DID学历认证系统开发框架

## 项目概述
基于区块链技术的去中心化身份识别(DID)学历认证系统，采用BLS12-381密码学基础，实现隐私保护的学历验证。

## 技术栈架构

### 核心密码学算法栈
```
BLS12-381椭圆曲线 (基础设施)
    ↓
BLS签名算法 (基础签名 + 聚合)
    ↓
BBS+签名 (选择性披露)
    ↓
Bulletproofs (范围证明)
    ↓
Groth16 (零知识验证)
```

### 系统架构层次
```
┌─────────────────────────────────────────────────────────┐
│                   前端层 (Vue 3)                        │
│  用户界面 | 钱包集成 | 私钥管理 | 本地加密计算              │
└─────────────────────────────────────────────────────────┘
                              ↓ HTTPS API
┌─────────────────────────────────────────────────────────┐
│                   后端层 (Node.js)                      │
│  业务逻辑 | 密码学计算辅助 | 区块链交互 | IPFS管理          │
└─────────────────────────────────────────────────────────┘
                    ↓                    ↓
┌─────────────────────────┐    ┌─────────────────────────┐
│      区块链层            │    │       存储层             │
│   智能合约 (Solidity)    │    │   IPFS分布式存储         │
│   DID注册 | 凭证管理     │    │   加密凭证 | DID文档      │
└─────────────────────────┘    └─────────────────────────┘
```

## 项目目录结构

```
did-education-system/
├── frontend/                          # Vue前端应用
│   ├── src/
│   │   ├── components/                # UI组件
│   │   │   ├── did/                   # DID相关组件
│   │   │   ├── credential/            # 凭证管理组件
│   │   │   └── verification/          # 验证相关组件
│   │   ├── crypto/                    # 前端密码学模块
│   │   │   ├── bls12-381.js          # 椭圆曲线操作
│   │   │   ├── bls-signature.js      # BLS签名
│   │   │   ├── bbs-plus.js           # BBS+选择性披露
│   │   │   └── wallet.js             # 密钥管理
│   │   ├── store/                     # Vuex状态管理
│   │   └── utils/                     # 工具函数
│   ├── package.json
│   └── vue.config.js
│
├── backend/                           # Node.js后端服务
│   ├── src/
│   │   ├── controllers/               # API控制器
│   │   │   ├── didController.js       # DID操作
│   │   │   ├── credentialController.js # 凭证管理
│   │   │   └── verificationController.js # 验证服务
│   │   ├── services/                  # 业务逻辑层
│   │   │   ├── cryptoService.js       # 密码学服务
│   │   │   ├── blockchainService.js   # 区块链交互
│   │   │   └── ipfsService.js         # IPFS服务
│   │   ├── crypto/                    # 密码学实现
│   │   │   ├── bulletproofs.js        # Bulletproofs实现
│   │   │   ├── groth16.js            # Groth16证明
│   │   │   └── circuits/             # 零知识证明电路
│   │   ├── models/                    # 数据模型
│   │   └── middleware/                # 中间件
│   ├── package.json
│   └── .env
│
├── contracts/                         # 智能合约
│   ├── contracts/
│   │   ├── DIDRegistry.sol           # DID注册合约
│   │   ├── CredentialRegistry.sol    # 凭证注册合约
│   │   ├── IssuerRegistry.sol        # 颁发者注册合约
│   │   └── RevocationRegistry.sol    # 撤销管理合约
│   ├── scripts/                      # 部署脚本
│   ├── test/                        # 合约测试
│   ├── hardhat.config.js
│   └── package.json
│
├── shared/                           # 共享模块
│   ├── types/                       # TypeScript类型定义
│   ├── constants/                   # 常量定义
│   └── schemas/                     # 数据模式
│
├── infrastructure/                   # 基础设施
│   ├── docker/                      # Docker配置
│   ├── k8s/                        # Kubernetes配置
│   └── scripts/                    # 部署脚本
│
├── docs/                           # 项目文档
│   ├── api/                        # API文档
│   ├── architecture/               # 架构文档
│   └── crypto/                     # 密码学文档
│
└── tests/                          # 集成测试
    ├── e2e/                        # 端到端测试
    └── integration/                # 集成测试
```

## 核心开发模块

### 1. 前端模块 (Vue 3 + TypeScript)

**技术栈**：
- Vue 3 + Composition API
- TypeScript
- Pinia (状态管理)
- Vite (构建工具)
- Web Crypto API + WebAssembly

**核心功能模块**：
```javascript
// 密钥管理模块
class WalletManager {
  generateKeyPair()     // 生成BLS12-381密钥对
  signMessage()         // BLS签名
  storePrivateKey()     // 安全存储私钥
}

// DID操作模块
class DIDManager {
  createDID()           // 创建DID身份
  resolveDID()          // 解析DID文档
  updateDIDDocument()   // 更新DID文档
}

// 凭证管理模块
class CredentialManager {
  requestCredential()   // 申请凭证
  storeCredential()     // 存储凭证
  generateProof()       // 生成选择性披露证明
}
```

### 2. 后端模块 (Node.js + Express)

**技术栈**：
- Node.js + Express
- TypeScript
- Redis (缓存和会话管理)
- IPFS (分布式存储)
- Ethers.js (区块链交互)

**核心服务模块**：
```javascript
// 密码学服务
class CryptoService {
  generateBBSProof()        // 生成BBS+证明
  generateBulletproof()     // 生成范围证明
  generateGroth16Proof()    // 生成最终ZK证明
  verifyProofs()            // 验证所有证明
}

// 区块链服务
class BlockchainService {
  deployContracts()         // 部署智能合约
  registerDID()             // 在链上注册DID
  registerCredential()      // 注册凭证哈希
  checkRevocation()         // 检查撤销状态
}

// IPFS服务
class IPFSService {
  uploadCredential()        // 上传加密凭证
  downloadCredential()      // 下载凭证
  updateDIDDocument()       // 更新DID文档
}
```

### 3. 智能合约模块 (Solidity)

**核心合约**：
```solidity
// DID注册合约
contract DIDRegistry {
    mapping(bytes32 => DIDDocument) dids;
    
    function registerDID(bytes32 didHash, string ipfsHash) external;
    function resolveDID(bytes32 didHash) external view returns (DIDDocument);
    function updateDID(bytes32 didHash, string newIpfsHash) external;
}

// 凭证注册合约
contract CredentialRegistry {
    mapping(bytes32 => CredentialMetadata) credentials;
    
    function registerCredential(bytes32 credHash, bytes32 issuerDID) external;
    function verifyCredential(bytes32 credHash) external view returns (bool);
}

// 撤销管理合约
contract RevocationRegistry {
    mapping(bytes32 => bool) revokedCredentials;
    
    function revokeCredential(bytes32 credHash) external;
    function isRevoked(bytes32 credHash) external view returns (bool);
}
```

## 开发工具和依赖

### 前端依赖
```json
{
  "dependencies": {
    "vue": "^3.3.0",
    "@vue/composition-api": "^1.7.0",
    "pinia": "^2.1.0",
    "@noble/bls12-381": "^1.4.0",
    "snarkjs": "^0.7.0",
    "ipfs-http-client": "^60.0.0",
    "ethers": "^6.7.0"
  }
}
```

### 后端依赖
```json
{
  "dependencies": {
    "express": "^4.18.0",
    "typescript": "^5.1.0",
    "@noble/bls12-381": "^1.4.0",
    "circomlib": "^2.0.5",
    "snarkjs": "^0.7.0",
    "ipfs-http-client": "^60.0.0",
    "ethers": "^6.7.0",
    "redis": "^4.6.0",
    "joi": "^17.9.0"
  }
}
```

### 智能合约依赖
```json
{
  "dependencies": {
    "@openzeppelin/contracts": "^4.9.0",
    "hardhat": "^2.17.0",
    "@nomiclabs/hardhat-ethers": "^2.2.0"
  }
}
```

## 部署架构

### 开发环境
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    
  backend:
    build: ./backend
    ports: ["8000:8000"]
    environment:
      - REDIS_URL=redis://redis:6379
      - IPFS_URL=http://ipfs:5001
      
  redis:
    image: redis:7.0
    
  ipfs:
    image: ipfs/go-ipfs:latest
    ports: ["5001:5001", "8080:8080"]
    
  ganache:
    image: trufflesuite/ganache:latest
    ports: ["8545:8545"]
```

### 生产环境架构
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Load Balancer │    │   CDN (前端)     │    │   IPFS Network  │
│   (Nginx)       │    │   (CloudFlare)   │    │   (分布式)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   后端集群       │    │   前端应用       │    │   区块链网络     │
│   (K8s Pods)    │    │   (静态托管)     │    │   (Ethereum)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │
         ▼
┌─────────────────┐
│   Redis集群      │
│   (缓存层)       │
└─────────────────┘
```

## 开发流程和最佳实践

### 1. 开发阶段
1. **本地开发**：使用Docker Compose启动完整开发环境
2. **密码学测试**：独立测试各密码学组件
3. **合约开发**：使用Hardhat本地网络测试
4. **集成测试**：端到端流程测试

### 2. 部署阶段
1. **测试网部署**：部署到以太坊测试网
2. **IPFS网络**：连接到IPFS主网
3. **性能测试**：负载测试和压力测试
4. **安全审计**：智能合约和密码学审计

### 3. 安全考虑
1. **私钥安全**：永不离开用户设备
2. **通信加密**：所有API使用HTTPS
3. **输入验证**：严格的参数验证
4. **速率限制**：防止DoS攻击

这个框架提供了完整的开发指南，从技术选型到部署架构，确保系统的安全性、可扩展性和可维护性。 