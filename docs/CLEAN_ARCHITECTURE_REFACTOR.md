# 清洁架构重构说明

## 新文件夹结构

后端新增清洁架构边界：

```text
backend/src/main/java/com/agri
├─ interfaces/web              # HTTP Controller，负责请求响应适配
├─ application                 # 用例层，编排业务流程
├─ domain/repository           # 领域仓储端口，不依赖 Spring/MyBatis
├─ infrastructure/persistence  # MyBatis 仓储适配器
├─ mapper                      # MyBatis SQL 映射，作为基础设施细节保留
├─ entity / dto                # 当前 MVP 的数据模型和响应模型
└─ common                      # Result、异常等通用设施
```

前端新增清洁边界：

```text
client/src
├─ app                         # 应用装配：bootstrap、router、plugins
├─ shared                      # 通用 request、utils
├─ features                    # auth、monitor、system 等业务能力入口
├─ pages                       # 路由页面组合层
├─ views / api / stores        # 旧路径兼容，逐步迁移
└─ components                  # 当前公共布局组件
```

## 架构说明

后端主动调用链调整为：

`Controller -> Application Use Case -> Domain Repository Interface -> Infrastructure Repository -> MyBatis Mapper`

这条依赖方向让 HTTP、数据库、MQTT、缓存等技术细节都停留在外层。业务用例只知道自己需要什么能力，例如查用户、查课程、保存问答记录，而不直接知道 MyBatis Mapper 的存在。

前端主动调用链调整为：

`Page -> Feature -> Shared API/Utils -> Backend`

当前页面仍复用原有 `views`，但路由入口已经切到 `pages`，应用装配切到 `app/bootstrap`。后续新增功能优先进入 `features`，旧 `api/stores/utils` 作为兼容层逐步变薄。

## 行为不变

- 后端 API 路径保持不变：`/api/auth/login`、`/api/monitor/history`、`/api/ai/chat` 等仍可直接访问。
- 前端路由保持不变：`/login`、`/home`、`/monitor`、`/aiHelper`、`/course`、`/about`。
- 数据库表、SQL 初始化、模拟数据和页面展示逻辑不变。
- 旧 `controller` 文件保留为兼容占位，避免已有静态检查和文档路径突然失效。
- 旧 `service` 文件保留为兼容 facade/历史入口，active web 层已经改为依赖 application use case。

## 兼容与迁移政策

1. 新业务优先写入 `application/domain/infrastructure/interfaces` 和 `app/shared/features/pages`。
2. 旧路径只做兼容，不再承载新的业务判断。
3. 等测试和调用方全部迁移后，再删除旧 `controller/service/views/api/stores` 兼容文件。
4. 若未来接入 Redis、真实 MQTT 指令或 DeepSeek/RAG，只新增 infrastructure adapter，不让 Controller 直接依赖第三方 SDK。

## 重构代码

本轮新增：

- 后端仓储端口：`domain/repository/*Repository.java`
- 后端 MyBatis 适配器：`infrastructure/persistence/MyBatis*Repository.java`
- 后端应用用例：`application/*/*UseCase.java`
- 后端 Web 适配器：`interfaces/web/*Controller.java`
- 前端应用装配：`app/bootstrap.js`、`app/router/index.js`
- 前端业务边界：`features/auth`、`features/monitor`、`features/system`
- 前端页面组合：`pages/*Page.vue`
