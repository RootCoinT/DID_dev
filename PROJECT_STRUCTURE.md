# DID学历认证系统 - 项目结构详解

## 项目根目录结构

```
did-education-system/
├── README.md                          # 项目概述和快速启动指南
├── package.json                       # 项目依赖和脚本管理
├── docker-compose.yml                 # 开发环境Docker配置
├── .gitignore                         # Git忽略文件配置
├── .env.example                       # 环境变量示例文件
├── lerna.json                         # Monorepo管理配置
└── PROJECT_STRUCTURE.md              # 本文档
```

## 前端模块 (frontend/)

```
frontend/
├── public/                            # 静态资源
│   ├── index.html                     # HTML模板
│   └── favicon.ico                    # 网站图标
├── src/
│   ├── main.ts                        # 应用入口文件
│   ├── App.vue                        # 根组件
│   ├── components/                    # Vue组件
│   │   ├── common/                    # 通用组件
│   │   │   ├── Loading.vue           # 加载组件
│   │   │   ├── Modal.vue             # 模态框组件
│   │   │   └── Notification.vue      # 通知组件
│   │   ├── did/                       # DID相关组件
│   │   │   ├── DIDCreation.vue       # DID创建
│   │   │   ├── DIDProfile.vue        # DID资料
│   │   │   └── DIDList.vue           # DID列表
│   │   ├── credential/                # 凭证管理组件
│   │   │   ├── CredentialRequest.vue  # 凭证申请
│   │   │   ├── CredentialDisplay.vue  # 凭证展示
│   │   │   ├── CredentialList.vue     # 凭证列表
│   │   │   └── CredentialIssue.vue    # 凭证颁发
│   │   └── verification/              # 验证相关组件
│   │       ├── ProofGeneration.vue    # 证明生成
│   │       ├── ProofVerification.vue  # 证明验证
│   │       └── SelectiveDisclosure.vue # 选择性披露
│   ├── crypto/                        # 前端密码学模块
│   │   ├── bls12-381.ts              # BLS12-381椭圆曲线操作
│   │   ├── bls-signature.ts          # BLS签名算法
│   │   ├── bbs-plus.ts               # BBS+选择性披露
│   │   ├── bulletproofs.ts           # Bulletproofs范围证明
│   │   ├── groth16.ts                # Groth16零知识证明
│   │   └── wallet.ts                 # 密钥管理和钱包功能
│   ├── store/                         # Pinia状态管理
│   │   ├── index.ts                  # Store入口
│   │   ├── modules/                  # 状态模块
│   │   │   ├── auth.ts               # 认证状态
│   │   │   ├── did.ts                # DID状态
│   │   │   ├── credential.ts         # 凭证状态
│   │   │   └── verification.ts       # 验证状态
│   ├── router/                        # Vue Router路由
│   │   ├── index.ts                  # 路由配置
│   │   └── guards.ts                 # 路由守卫
│   ├── views/                         # 页面组件
│   │   ├── Home.vue                  # 首页
│   │   ├── Login.vue                 # 登录页
│   │   ├── Register.vue              # 注册页
│   │   ├── Dashboard.vue             # 仪表板
│   │   ├── Profile.vue               # 个人资料
│   │   ├── Credentials.vue           # 凭证管理
│   │   └── Verification.vue          # 验证页面
│   ├── utils/                         # 工具函数
│   │   ├── api.ts                    # API请求封装
│   │   ├── crypto-utils.ts           # 密码学工具
│   │   ├── storage.ts                # 本地存储管理
│   │   └── validators.ts             # 表单验证
│   ├── assets/                        # 静态资源
│   │   ├── styles/                   # 样式文件
│   │   └── images/                   # 图片资源
│   └── types/                         # TypeScript类型定义
│       ├── did.ts                    # DID相关类型
│       ├── credential.ts             # 凭证相关类型
│       └── crypto.ts                 # 密码学相关类型
├── package.json                       # 前端依赖配置
├── vite.config.ts                     # Vite配置
├── tsconfig.json                      # TypeScript配置
└── Dockerfile                         # Docker构建文件
```

## 后端模块 (backend/)

```
backend/
├── src/
│   ├── app.ts                         # Express应用入口
│   ├── server.ts                      # 服务器启动文件
│   ├── controllers/                   # API控制器
│   │   ├── authController.ts          # 认证控制器
│   │   ├── didController.ts           # DID操作控制器
│   │   ├── credentialController.ts    # 凭证管理控制器
│   │   ├── verificationController.ts  # 验证服务控制器
│   │   └── issuerController.ts        # 颁发者管理控制器
│   ├── services/                      # 业务逻辑层
│   │   ├── authService.ts             # 认证服务
│   │   ├── didService.ts              # DID服务
│   │   ├── credentialService.ts       # 凭证服务
│   │   ├── cryptoService.ts           # 密码学服务
│   │   ├── blockchainService.ts       # 区块链交互服务
│   │   ├── ipfsService.ts             # IPFS服务
│   │   └── notificationService.ts     # 通知服务
│   ├── crypto/                        # 密码学实现
│   │   ├── bls-operations.ts          # BLS操作
│   │   ├── bbs-plus.ts               # BBS+实现
│   │   ├── bulletproofs.ts           # Bulletproofs实现
│   │   ├── groth16.ts                # Groth16实现
│   │   └── circuits/                 # 零知识证明电路
│   │       ├── credential-circuit.circom # 凭证验证电路
│   │       └── range-proof-circuit.circom # 范围证明电路
│   ├── models/                        # 数据模型
│   │   ├── User.ts                   # 用户模型
│   │   ├── DID.ts                    # DID模型
│   │   ├── Credential.ts             # 凭证模型
│   │   ├── Issuer.ts                 # 颁发者模型
│   │   └── VerificationRequest.ts    # 验证请求模型
│   ├── middleware/                    # 中间件
│   │   ├── auth.ts                   # 认证中间件
│   │   ├── validation.ts             # 输入验证中间件
│   │   ├── rateLimit.ts              # 限流中间件
│   │   └── errorHandler.ts           # 错误处理中间件
│   ├── routes/                        # 路由定义
│   │   ├── index.ts                  # 路由入口
│   │   ├── auth.ts                   # 认证路由
│   │   ├── did.ts                    # DID路由
│   │   ├── credential.ts             # 凭证路由
│   │   └── verification.ts           # 验证路由
│   ├── utils/                         # 工具函数
│   │   ├── logger.ts                 # 日志工具
│   │   ├── crypto-utils.ts           # 密码学工具
│   │   ├── database.ts               # 数据库连接
│   │   └── validators.ts             # 数据验证
│   └── config/                        # 配置文件
│       ├── database.ts               # 数据库配置
│       ├── blockchain.ts             # 区块链配置
│       ├── ipfs.ts                   # IPFS配置
│       └── crypto.ts                 # 密码学配置
├── tests/                             # 测试文件
│   ├── unit/                         # 单元测试
│   ├── integration/                  # 集成测试
│   └── fixtures/                     # 测试数据
├── package.json                       # 后端依赖配置
├── tsconfig.json                      # TypeScript配置
├── jest.config.js                     # Jest测试配置
└── Dockerfile                         # Docker构建文件
```

## 智能合约模块 (contracts/)

```
contracts/
├── contracts/                         # Solidity合约
│   ├── DIDRegistry.sol               # DID注册合约
│   ├── CredentialRegistry.sol        # 凭证注册合约
│   ├── IssuerRegistry.sol            # 颁发者注册合约
│   ├── RevocationRegistry.sol        # 撤销管理合约
│   ├── interfaces/                   # 合约接口
│   │   ├── IDID.sol                  # DID接口
│   │   ├── ICredential.sol           # 凭证接口
│   │   └── IRevocation.sol           # 撤销接口
│   └── libraries/                    # 合约库
│       ├── CryptoLib.sol             # 密码学库
│       └── Utils.sol                 # 工具库
├── scripts/                          # 部署脚本
│   ├── deploy.js                     # 主部署脚本
│   ├── setup.js                     # 初始化脚本
│   └── upgrade.js                   # 升级脚本
├── test/                             # 合约测试
│   ├── DIDRegistry.test.js          # DID合约测试
│   ├── CredentialRegistry.test.js   # 凭证合约测试
│   └── integration.test.js          # 集成测试
├── artifacts/                        # 编译产物
├── cache/                            # 编译缓存
├── package.json                      # 合约依赖配置
├── hardhat.config.js                # Hardhat配置
└── .env.example                      # 环境变量示例
```

## 共享模块 (shared/)

```
shared/
├── types/                            # 共享TypeScript类型
│   ├── did.ts                       # DID类型定义
│   ├── credential.ts                # 凭证类型定义
│   ├── crypto.ts                    # 密码学类型定义
│   └── api.ts                       # API接口类型
├── constants/                        # 常量定义
│   ├── crypto.ts                    # 密码学常量
│   ├── did.ts                       # DID常量
│   └── errors.ts                    # 错误代码常量
├── schemas/                          # 数据模式
│   ├── credential.json              # 凭证JSON Schema
│   ├── did-document.json            # DID文档Schema
│   └── proof.json                   # 证明Schema
└── utils/                           # 共享工具函数
    ├── crypto.ts                    # 密码学工具
    ├── validation.ts                # 验证工具
    └── formatting.ts                # 格式化工具
```

## 基础设施模块 (infrastructure/)

```
infrastructure/
├── docker/                          # Docker配置
│   ├── frontend.Dockerfile         # 前端镜像
│   ├── backend.Dockerfile          # 后端镜像
│   └── nginx.conf                  # Nginx配置
├── k8s/                            # Kubernetes配置
│   ├── namespace.yaml              # 命名空间
│   ├── frontend-deployment.yaml    # 前端部署
│   ├── backend-deployment.yaml     # 后端部署
│   ├── database-deployment.yaml    # 数据库部署
│   └── ingress.yaml               # 入口配置
└── scripts/                       # 部署脚本
    ├── deploy-local.sh            # 本地部署
    ├── deploy-staging.sh          # 测试环境部署
    └── deploy-production.sh       # 生产环境部署
```

## 文档模块 (docs/)

```
docs/
├── api/                            # API文档
│   ├── authentication.md          # 认证API
│   ├── did.md                     # DID API
│   ├── credential.md              # 凭证API
│   └── verification.md            # 验证API
├── architecture/                   # 架构文档
│   ├── system-overview.md         # 系统概述
│   ├── security-model.md          # 安全模型
│   └── deployment-guide.md        # 部署指南
├── crypto/                        # 密码学文档
│   ├── bls12-381.md              # BLS12-381说明
│   ├── bbs-plus.md               # BBS+算法说明
│   ├── bulletproofs.md           # Bulletproofs说明
│   └── groth16.md                # Groth16说明
└── user-guide/                    # 用户指南
    ├── getting-started.md         # 快速开始
    ├── issuer-guide.md           # 颁发者指南
    ├── holder-guide.md           # 持有者指南
    └── verifier-guide.md         # 验证者指南
```

## 测试模块 (tests/)

```
tests/
├── e2e/                           # 端到端测试
│   ├── user-flows/               # 用户流程测试
│   ├── api-tests/                # API测试
│   └── ui-tests/                 # UI测试
├── integration/                   # 集成测试
│   ├── blockchain-integration/   # 区块链集成测试
│   ├── ipfs-integration/         # IPFS集成测试
│   └── crypto-integration/       # 密码学集成测试
├── performance/                   # 性能测试
│   ├── load-tests/               # 负载测试
│   └── stress-tests/             # 压力测试
└── security/                     # 安全测试
    ├── penetration-tests/        # 渗透测试
    └── crypto-tests/             # 密码学安全测试
```

## 关键配置文件说明

### .env.example (环境变量模板)
```bash
# 开发/生产环境标识
NODE_ENV=development

# 后端服务配置
PORT=8000
JWT_SECRET=your-super-secret-jwt-key

# 数据库配置
MONGODB_URI=mongodb://localhost:27017/did_education
REDIS_URL=redis://localhost:6379

# 区块链配置
BLOCKCHAIN_URL=http://localhost:8545
PRIVATE_KEY=your-deployer-private-key

# IPFS配置
IPFS_URL=http://localhost:5001

# 前端配置
VITE_API_URL=http://localhost:8000
VITE_BLOCKCHAIN_URL=http://localhost:8545
```

### lerna.json (Monorepo配置)
```json
{
  "version": "1.0.0",
  "npmClient": "npm",
  "command": {
    "publish": {
      "conventionalCommits": true
    },
    "version": {
      "allowBranch": ["master", "main"]
    }
  },
  "packages": [
    "frontend",
    "backend",
    "contracts",
    "shared"
  ]
}
```

这个结构为开发团队提供了清晰的模块划分和职责分离，有利于并行开发和维护。 