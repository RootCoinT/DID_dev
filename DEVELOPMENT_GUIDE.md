# DID学历认证系统 - 开发指南

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0
- Docker >= 20.0.0
- Docker Compose >= 2.0.0
- Git

### 本地开发环境搭建

#### 1. 克隆项目
```bash
git clone https://github.com/your-org/did-education-system.git
cd did-education-system
```

#### 2. 安装依赖
```bash
# 安装根目录依赖
npm install

# 安装所有子模块依赖
npm run install:all
```

#### 3. 环境配置
```bash
# 复制环境变量模板
cp .env.example .env

# 编辑环境变量 (使用你喜欢的编辑器)
nano .env
```

#### 4. 启动开发环境
```bash
# 使用Docker Compose启动所有服务
npm run deploy:local

# 或者分别启动各个服务
npm run dev
```

#### 5. 访问应用
- 前端应用: http://localhost:3000
- 后端API: http://localhost:8000
- 区块链RPC: http://localhost:8545
- IPFS Gateway: http://localhost:8080
- IPFS API: http://localhost:5001

## 开发工作流

### 前端开发

#### 技术栈
- Vue 3 + Composition API
- TypeScript
- Pinia (状态管理)
- Vue Router
- Vite (构建工具)
- Tailwind CSS (样式框架)

#### 开发命令
```bash
cd frontend

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行测试
npm run test

# 类型检查
npm run type-check

# 代码格式化
npm run format

# 代码检查
npm run lint
```

#### 目录结构说明
```
src/
├── components/     # 可复用组件
├── views/         # 页面级组件
├── router/        # 路由配置
├── store/         # 状态管理
├── crypto/        # 密码学模块
├── utils/         # 工具函数
└── types/         # 类型定义
```

#### 开发规范
1. **组件命名**: 使用PascalCase，如`CredentialList.vue`
2. **文件组织**: 按功能模块组织，不要过深的嵌套
3. **状态管理**: 复杂状态使用Pinia，简单状态使用ref/reactive
4. **类型安全**: 充分利用TypeScript，避免any类型

### 后端开发

#### 技术栈
- Node.js + Express
- TypeScript
- Redis (缓存和会话管理)
- IPFS (分布式存储)
- Ethers.js (区块链交互)

#### 开发命令
```bash
cd backend

# 启动开发服务器 (热重载)
npm run dev

# 构建
npm run build

# 启动生产服务器
npm run start

# 运行测试
npm run test

# 监听模式测试
npm run test:watch

# 生成测试覆盖率
npm run test:coverage
```

#### API开发规范
1. **RESTful设计**: 遵循REST原则
2. **错误处理**: 统一的错误处理中间件
3. **输入验证**: 使用Joi或类似库验证输入
4. **响应格式**: 统一的JSON响应格式
5. **文档**: 使用OpenAPI/Swagger文档

#### 示例API响应格式
```json
{
  "success": true,
  "data": {},
  "message": "操作成功",
  "code": 200,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### 智能合约开发

#### 技术栈
- Solidity
- Hardhat
- OpenZeppelin
- Ethers.js

#### 开发命令
```bash
cd contracts

# 编译合约
npx hardhat compile

# 运行测试
npx hardhat test

# 启动本地节点
npx hardhat node

# 部署到本地
npx hardhat run scripts/deploy.js --network localhost

# 部署到测试网
npx hardhat run scripts/deploy.js --network goerli
```

#### 合约开发规范
1. **安全第一**: 遵循智能合约安全最佳实践
2. **Gas优化**: 注意Gas消耗，优化合约性能
3. **可升级性**: 考虑合约升级策略
4. **事件日志**: 重要操作要记录事件
5. **测试覆盖**: 确保100%测试覆盖率

## 密码学模块开发

### BLS12-381实现

#### 前端实现 (frontend/src/crypto/bls12-381.ts)
```typescript
import { bls12_381 } from '@noble/bls12-381';

export class BLS12381Operations {
  // 生成密钥对
  static generateKeyPair() {
    const privateKey = bls12_381.utils.randomPrivateKey();
    const publicKey = bls12_381.getPublicKey(privateKey);
    return { privateKey, publicKey };
  }

  // BLS签名
  static sign(message: Uint8Array, privateKey: Uint8Array) {
    return bls12_381.sign(message, privateKey);
  }

  // 签名验证
  static verify(signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array) {
    return bls12_381.verify(signature, message, publicKey);
  }
}
```

#### 后端实现 (backend/src/crypto/bls-operations.ts)
```typescript
import { bls12_381 } from '@noble/bls12-381';

export class BLSService {
  // 聚合签名
  static aggregateSignatures(signatures: Uint8Array[]) {
    return bls12_381.aggregateSignatures(signatures);
  }

  // 验证聚合签名
  static verifyAggregateSignature(
    aggregateSignature: Uint8Array,
    messages: Uint8Array[],
    publicKeys: Uint8Array[]
  ) {
    return bls12_381.verifyBatch(aggregateSignature, messages, publicKeys);
  }
}
```

### BBS+签名实现

#### 核心功能
```typescript
export class BBSPlusService {
  // 生成BBS+签名
  static async sign(messages: string[], privateKey: Uint8Array): Promise<BBSSignature> {
    // 实现BBS+签名逻辑
  }

  // 生成选择性披露证明
  static async createProof(
    signature: BBSSignature,
    messages: string[],
    revealedIndices: number[],
    privateKey: Uint8Array
  ): Promise<BBSProof> {
    // 实现选择性披露证明生成
  }

  // 验证选择性披露证明
  static async verifyProof(
    proof: BBSProof,
    revealedMessages: string[],
    publicKey: Uint8Array
  ): Promise<boolean> {
    // 实现证明验证
  }
}
```

### Bulletproofs实现

#### 范围证明
```typescript
export class BulletproofsService {
  // 生成范围证明
  static generateRangeProof(
    value: number,
    min: number,
    max: number,
    blinding: Uint8Array
  ): RangeProof {
    // 实现范围证明生成
  }

  // 验证范围证明
  static verifyRangeProof(
    proof: RangeProof,
    min: number,
    max: number,
    commitment: Uint8Array
  ): boolean {
    // 实现范围证明验证
  }
}
```

### Groth16实现

#### 零知识证明电路
```circom
// backend/src/crypto/circuits/credential-circuit.circom
pragma circom 2.0.0;

template CredentialVerification() {
    // 私有输入
    signal private input gpa;
    signal private input graduationYear;
    signal private input credentialHash;
    
    // 公共输入
    signal input minGpa;
    signal input yearRange[2];
    signal input expectedHash;
    
    // 输出
    signal output isValid;
    
    // 约束条件
    component geq = GreaterEqThan(32);
    geq.in[0] <== gpa;
    geq.in[1] <== minGpa;
    
    component range = Range(32);
    range.in <== graduationYear;
    range.min <== yearRange[0];
    range.max <== yearRange[1];
    
    component hash = Poseidon(3);
    hash.inputs[0] <== gpa;
    hash.inputs[1] <== graduationYear;
    hash.inputs[2] <== credentialHash;
    
    // 所有条件都满足才输出1
    isValid <== geq.out * range.out * (hash.out === expectedHash);
}
```

## 存储架构说明

### 混合存储策略

#### 1. 区块链存储（最小化）
```typescript
// 只存储关键哈希和状态
interface OnChainData {
  didMapping: { didHash: string, ipfsHash: string };     // DID映射
  credentialMeta: { credHash: string, issuerDID: string }; // 凭证元数据
  revocationStatus: { credHash: string, isRevoked: boolean }; // 撤销状态
}
```

#### 2. IPFS存储（详细数据）
```typescript
// 存储完整的结构化数据
interface IPFSData {
  didDocuments: DIDDocument[];      // 完整DID文档
  credentials: Credential[];        // 完整凭证内容（加密）
  proofs: ZKProof[];               // 零知识证明数据
}
```

#### 3. Redis存储（缓存和会话）
```typescript
// 临时数据和缓存
interface RedisData {
  userSessions: UserSession[];      // 用户会话管理
  cachedDIDs: CachedDIDDocument[];  // DID文档缓存
  proofRequests: ProofRequest[];    // 证明请求缓存
}
```

### 数据流设计

```typescript
// 典型的数据存储流程
class HybridStorageService {
  // DID注册流程
  async registerDID(didDocument: DIDDocument): Promise<string> {
    // 1. 上传到IPFS
    const ipfsHash = await this.ipfsService.upload(didDocument);
    
    // 2. 在区块链注册映射
    const didHash = keccak256(didDocument.id);
    await this.blockchainService.registerDID(didHash, ipfsHash);
    
    // 3. 缓存到Redis（可选）
    await this.redisService.cacheDID(didDocument.id, didDocument);
    
    return ipfsHash;
  }

  // 凭证验证流程
  async verifyCredential(credentialId: string): Promise<boolean> {
    // 1. 从区块链获取基本信息
    const meta = await this.blockchainService.getCredentialMeta(credentialId);
    
    // 2. 检查撤销状态
    const isRevoked = await this.blockchainService.isRevoked(credentialId);
    if (isRevoked) return false;
    
    // 3. 从IPFS获取完整凭证
    const credential = await this.ipfsService.getCredential(credentialId);
    
    // 4. 验证签名
    return this.cryptoService.verifyCredentialSignature(credential);
  }
}
```

## 测试策略

### 单元测试

#### 前端测试 (Vitest)
```typescript
// frontend/src/crypto/bls12-381.test.ts
import { describe, it, expect } from 'vitest';
import { BLS12381Operations } from './bls12-381';

describe('BLS12-381 Operations', () => {
  it('should generate valid key pair', () => {
    const { privateKey, publicKey } = BLS12381Operations.generateKeyPair();
    expect(privateKey).toHaveLength(32);
    expect(publicKey).toHaveLength(48);
  });

  it('should sign and verify correctly', () => {
    const { privateKey, publicKey } = BLS12381Operations.generateKeyPair();
    const message = new TextEncoder().encode('test message');
    
    const signature = BLS12381Operations.sign(message, privateKey);
    const isValid = BLS12381Operations.verify(signature, message, publicKey);
    
    expect(isValid).toBe(true);
  });
});
```

#### 后端测试 (Jest)
```typescript
// backend/src/services/credentialService.test.ts
import { CredentialService } from './credentialService';
import { mockCredentialData } from '../tests/fixtures/credentials';

describe('CredentialService', () => {
  describe('issueCredential', () => {
    it('should issue a valid credential', async () => {
      const credential = await CredentialService.issueCredential(mockCredentialData);
      
      expect(credential.id).toBeDefined();
      expect(credential.signature).toBeDefined();
      expect(credential.issuer).toBe(mockCredentialData.issuer);
    });
  });
});
```

### 集成测试

#### API集成测试
```typescript
// backend/src/tests/integration/credential.test.ts
import request from 'supertest';
import app from '../../app';

describe('Credential API', () => {
  it('POST /api/credentials - should create credential', async () => {
    const response = await request(app)
      .post('/api/credentials')
      .send({
        recipientDID: 'did:example:123',
        credentialData: {
          degree: 'Master of Computer Science',
          gpa: 3.8,
          graduationYear: 2024
        }
      })
      .expect(201);

    expect(response.body.success).toBe(true);
    expect(response.body.data.credential).toBeDefined();
  });
});
```

### 端到端测试

#### 用户流程测试 (Cypress)
```typescript
// tests/e2e/credential-issuance.cy.ts
describe('Credential Issuance Flow', () => {
  it('should complete full credential issuance process', () => {
    // 1. 学生登录
    cy.visit('/login');
    cy.get('[data-cy=email]').type('student@university.edu');
    cy.get('[data-cy=password]').type('password123');
    cy.get('[data-cy=login-btn]').click();

    // 2. 申请凭证
    cy.visit('/credentials/request');
    cy.get('[data-cy=degree-select]').select('Master of Computer Science');
    cy.get('[data-cy=submit-request]').click();

    // 3. 验证申请成功
    cy.get('[data-cy=success-message]').should('contain', '申请已提交');
  });
});
```

## 部署指南

### 本地部署

#### 使用Docker Compose
```bash
# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f backend

# 停止服务
docker-compose down
```

### 测试环境部署

#### 环境变量配置
```bash
# .env.staging
NODE_ENV=staging
API_URL=https://api-staging.did-education.com
BLOCKCHAIN_URL=https://goerli.infura.io/v3/your-project-id
IPFS_URL=https://ipfs.infura.io:5001
```

#### 部署命令
```bash
# 构建镜像
docker build -t did-education/frontend:staging ./frontend
docker build -t did-education/backend:staging ./backend

# 推送到镜像仓库
docker push did-education/frontend:staging
docker push did-education/backend:staging

# 部署到Kubernetes
kubectl apply -f infrastructure/k8s/
```

### 生产环境部署

#### 安全配置
1. **HTTPS强制**: 所有流量使用HTTPS
2. **环境变量**: 敏感信息使用Kubernetes Secrets
3. **网络策略**: 限制服务间通信
4. **监控报警**: 设置详细的监控和报警

#### 性能优化
1. **负载均衡**: 使用Nginx或云负载均衡器
2. **缓存策略**: Redis缓存 + CDN
3. **IPFS优化**: 使用IPFS集群和pinning服务
4. **资源限制**: 设置合理的CPU和内存限制

## 开发工具推荐

### IDE配置
- **VSCode**: 推荐使用VSCode + Vue插件
- **WebStorm**: 对TypeScript支持很好
- **配置文件**: 项目包含`.vscode/`配置

### 有用的VSCode插件
```json
{
  "recommendations": [
    "vue.volar",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "solidity.solidity"
  ]
}
```

### Git工作流
1. **分支策略**: 使用Git Flow
2. **提交规范**: 遵循Conventional Commits
3. **代码审查**: 所有代码都需要Code Review
4. **自动化**: 使用GitHub Actions进行CI/CD

### 调试技巧
1. **前端调试**: 使用Vue DevTools
2. **后端调试**: 使用VSCode调试器
3. **合约调试**: 使用Hardhat console
4. **网络调试**: 使用Postman或Insomnia
5. **IPFS调试**: 使用IPFS Web UI

这个开发指南为团队提供了详细的开发流程和最佳实践，确保系统的去中心化、安全性和开发效率。 