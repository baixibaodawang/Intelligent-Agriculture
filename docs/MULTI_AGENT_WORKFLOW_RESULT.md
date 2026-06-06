# 多代理工作流结果

## 角色分工

本轮按 4 个协作代理审阅项目：

- 架构师：检查清洁架构边界、依赖方向和长期演进路线。
- 工程师：检查当前实现是否可扩展、哪些文件适合继续改造。
- 审核者：按代码审查方式找行为回归、测试盲区和兼容层风险。
- 优化器：从性能、低耦合和维护成本角度给出最小优化集。

## 架构

当前后端主链路为：

`Controller -> Application Use Case -> Domain Repository Interface -> Infrastructure Repository -> MyBatis Mapper`

当前前端主链路为：

`App Bootstrap/Router -> Pages -> Views/Features -> Shared API/Utils -> Backend`

架构师结论：后端边界已经基本成立，真实 HTTP 入口位于 `interfaces.web`，应用用例位于 `application`，数据访问端口位于 `domain.repository`，MyBatis 细节位于 `infrastructure.persistence`。前端已经建立 `app/shared/features/pages`，但还处在兼容迁移期。

## 实现

工程师结论：项目已经覆盖 MVP 所需能力：

- 登录、首页总览、监测数据、课程、设备、告警、AI 助手、系统健康。
- Caffeine 缓存、前端短 TTL、Element Plus 按需引入、ECharts 模块化。
- MQTT/SSE 接入点保留，AI 图像识别和大模型接口保留占位。

本轮最终优化已落地：

- 旧 `service` 层改为兼容 facade，统一委托 `application` 用例。
- `AiService` 不再直接依赖 `QaRecordMapper`，避免旧层绕过领域端口。
- 前端测试改为检查 `app/bootstrap.js` 中的真实应用装配，减少旧入口误导。

## 审核反馈

审核者指出的主要问题：

1. 前端测试仍检查旧 `main.js`，容易和新 app 入口漂移。
2. `AiServiceTest` 与 `AiService` 构造函数迁移存在潜在不一致。
3. 新旧路由和页面兼容层并存，有长期漂移风险。
4. 旧 `controller` 占位类可能误导维护者。
5. 结构测试偏静态，真实行为测试还可以继续加强。

已处理：

- 前端测试改为读取 `client/src/app/bootstrap.js`。
- `AiServiceTest` 改为通过 `AiUseCase` 构造兼容 service。
- 清洁架构保护测试新增旧 service facade 约束。

保留为后续演进：

- 删除旧 `controller`、旧 `views/api/stores` 兼容层。
- 为 Controller 到 UseCase 的 wiring 增加 Spring 层集成测试。
- 为 SSE 解析、mock fallback 和缓存失效补更多运行时测试。

## 最终优化版本

最终优化版本采用“低风险收口”：

1. 后端 active 入口稳定在 `interfaces.web`。
2. 应用编排稳定在 `application`。
3. 数据访问稳定通过 `domain.repository` 端口进入 `infrastructure.persistence`。
4. 旧 `service` 层不再承载业务逻辑，只作为兼容 facade。
5. 前端真实装配入口稳定在 `app/bootstrap.js` 和 `app/router/index.js`。
6. 旧前端目录保留兼容，但新代码优先进入 `features` 与 `shared`。

## 下一步建议

- 将 `MultipartFile` 从 `AiUseCase` 中移出，改为应用层命令对象或 AI 文件端口。
- 将 `SystemUseCase` 中的 `CacheManager`、`DataSource` 抽成基础设施端口。
- 将 SSE 增加心跳、有限超时和异常解析保护。
- 逐步把 `pages` 从包裹旧 `views` 变成真正页面组合层。
- 删除旧兼容层前，先把静态测试迁移到新路径。
