# 清洁架构重构设计

## 背景

当前项目已经具备完整 MVP 能力，但后端仍以传统 `controller/service/mapper` 横向分层为主，前端仍以 `views/api/stores/utils` 横向目录为主。随着后续接入真实 IoT、AI、课程管理、权限和运营后台，业务规则、接口适配和基础设施会逐渐缠在一起。

本次重构目标是行为不变、结构改进：保持原 API 路径、页面路由、数据库表和联调方式不变，逐步引入清洁架构边界，降低未来扩展成本。

## 推荐方案

采用渐进式清洁架构，不一次性搬空所有旧目录。

后端新增并使用以下边界：

- `interfaces.web`：HTTP Controller，只做请求/响应适配。
- `application.*`：应用用例，编排登录、首页、监测、设备、告警、课程、AI、系统运维。
- `domain.repository`：业务需要的数据访问接口，不暴露 MyBatis。
- `infrastructure.persistence`：MyBatis Mapper 的仓储实现。
- `infrastructure.realtime`：MQTT、SSE 等实时通信实现。
- `infrastructure.cache` / `infrastructure.config`：缓存和 Web 配置。
- `common`：统一返回、异常处理、通用基础类。

前端新增并使用以下边界：

- `app`：应用装配，包含入口、路由、插件。
- `shared`：通用请求、工具、样式、布局组件。
- `features`：按业务能力收口 API、Store、数据转换。
- `pages`：页面组合层，尽量只编排 feature 和 shared 组件。

## 数据流

后端数据流：

`Controller -> Application Use Case -> Domain Repository Interface -> Infrastructure Repository -> MyBatis Mapper -> MySQL`

前端数据流：

`Page -> Feature Store/API -> Shared Request -> Backend API`

## 约束

- 不改变已有接口路径，例如 `/api/auth/login`、`/api/monitor/history`。
- 不改变前端路由，例如 `/login`、`/home`、`/monitor`。
- 保留旧类作为兼容薄封装，避免一次性重命名造成测试和联调成本过高。
- 新代码优先依赖接口和用例，旧 `service` 层逐步降级为兼容 facade。

## 测试策略

- 新增静态结构测试，约束清洁架构目录和依赖方向。
- 保留现有前端单测、后端 JUnit、构建和 API smoke test。
- 重构后重新启动前后端，确认登录、系统健康、监测历史接口仍可用。
