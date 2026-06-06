# 智慧农业AI科普助学平台系统设计

## 1. 系统架构

平台采用前后端分离的模块化单体架构，先保证创业 MVP 可快速演示、可部署、可继续拆分。

```mermaid
flowchart LR
  Browser["Vue3 前端"] --> Api["Spring Boot REST API"]
  Api --> Service["业务服务层"]
  Service --> Cache["Caffeine 本地缓存"]
  Service --> MySQL["MySQL 数据库"]
  Mqtt["MQTT 设备数据"] --> Subscriber["后端 MQTT 客户端"]
  Subscriber --> Service
  Service --> Sse["SSE 实时推送"]
  Sse --> Browser
  Service --> Ai["AI/IoT 第三方适配器"]
```

核心原则：

- 前端只负责展示、交互、状态管理和接口调用，不直接持有数据库或设备连接。
- 后端按 Controller / Service / Mapper / Entity 分层，统一返回 `Result`，统一异常处理。
- IoT、AI 大模型、图像识别都以适配器方式预留，避免第三方接口污染业务代码。
- 读多写少的数据先使用 Caffeine 本地缓存，未来并发升高后可平滑迁移 Redis。

## 2. 组件结构

前端：

- `views`：首页、监测、AI助手、课程、关于、登录页面。
- `components`：全局布局与公共组件。
- `api`：Axios 请求封装，按业务模块拆分。
- `stores`：Pinia 管理用户与设备相关状态。
- `utils`：格式化、缓存存取、监测数据归一化。

后端：

- `controller`：REST API 入口。
- `service`：业务编排、缓存策略、第三方接口占位。
- `mapper`：MyBatis SQL 映射。
- `entity` / `dto`：数据库实体与接口响应模型。
- `mqtt` / `realtime`：MQTT 订阅与 SSE 推送通道。
- `config`：跨域、缓存等基础设施配置。

## 3. 数据流

登录流程：

1. 用户在 `/login` 输入账号密码。
2. 前端调用 `POST /api/auth/login`。
3. 后端校验 MySQL 用户表，返回演示 token 和用户信息。
4. 前端 Pinia 与本地存储保存登录状态，路由守卫放行业务页面。

监测流程：

1. 前端进入 `/monitor` 调用 `GET /api/monitor/latest` 与 `GET /api/monitor/history`。
2. 历史数据走 `monitorHistory` 缓存，降低图表重复刷新压力。
3. MQTT 收到设备数据后写入环境监测表，并通过 SSE 推送给在线页面。
4. 新数据写入会清理监测历史和首页总览缓存。

AI 助手流程：

1. 图片上传调用 `POST /api/ai/recognize`，当前返回模拟识别结果。
2. 文本问答调用 `POST /api/ai/chat`，当前写入 `qa_record` 并返回模拟答案。
3. 生产环境替换 `AiService` 中的接口占位即可接入农业识别模型、大模型或 RAG 知识库。

系统运维流程：

1. 前端布局挂载后调用 `GET /api/system/health`。
2. 后端检查数据库连接和缓存管理器，返回 `UP` / `DEGRADED` 状态。
3. 管理端可调用 `GET /api/system/cache` 查看缓存组，调用 `POST /api/system/cache/clear` 清理缓存。

## 4. API 设计

核心 API 维持 REST 风格：

- `POST /api/auth/login`：登录。
- `GET /api/dashboard/overview`：首页总览。
- `GET /api/monitor/latest`：最新环境数据。
- `GET /api/monitor/history`：历史趋势数据。
- `GET /api/monitor/stream`：SSE 实时数据流。
- `GET /api/devices`：设备列表。
- `POST /api/devices/{id}/command`：设备控制占位。
- `GET /api/alerts`：告警列表。
- `POST /api/alerts/{id}/resolve`：告警处理。
- `GET /api/courses`：课程列表。
- `POST /api/ai/chat`：AI 问答。
- `POST /api/ai/recognize`：AI 图像识别占位。
- `GET /api/system/health`：系统健康检查。
- `GET /api/system/cache`：缓存信息。
- `POST /api/system/cache/clear`：清理缓存。

## 5. 数据库模式

MySQL 当前覆盖 MVP 的核心业务对象：

- `sys_user`：登录用户。
- `farm_site`：校园农场、乡村示范田、温室基地。
- `iot_device`：传感器、灌溉、补光、摄像头等设备。
- `environment_data`：温湿度、土壤湿度、光照、CO2、PH 等监测数据。
- `alert_event`：设备离线、环境异常、维护提醒。
- `course` / `course_lesson`：科普课程与章节。
- `qa_record`：AI 问答记录。
- `practice_activity`：研学、劳动实践、农技培训活动。

高频查询索引：

- `idx_environment_site_created_at(site_id, created_at)`：园区维度趋势图查询。
- `idx_alert_resolved_created_at(resolved, created_at)`：未处理告警与首页统计。
- `idx_device_status(status)`：在线设备统计与设备状态过滤。

## 6. 缓存策略

当前使用 Caffeine 本地缓存：

- `dashboardOverview`：首页汇总数据，TTL 30 秒。
- `courseList`：课程列表，TTL 30 秒。
- `deviceList`：设备列表，TTL 30 秒。
- `alertList`：最近告警，TTL 30 秒。
- `monitorHistory`：近 7 条趋势数据，TTL 30 秒。

写入或状态变化时清理相关缓存：

- 课程新增、更新、删除：清理课程列表和首页总览。
- 告警处理：清理告警列表和首页总览。
- 设备控制：清理设备列表和首页总览。
- 新监测数据写入：清理监测历史和首页总览。

扩展方向：

- 单机演示继续使用 Caffeine。
- 多实例部署切换 Redis，缓存注解可保留，只替换 CacheManager。
- 实时数据仍以 SSE 或 WebSocket 推送，不依赖缓存轮询。

## 7. 最小生产版本实现边界

本版本实现可运行、可演示、可扩展的最小生产骨架：

- 已有登录、课程、监测、AI 助手、设备、告警、首页总览 API。
- 已有 MQTT/SSE 接入点，当前用于模拟与预留。
- 已有系统健康检查和缓存管理接口。
- AI 与 IoT 第三方调用保留清晰注释和替换位置。

暂不包含复杂权限、审计日志、分布式锁、对象存储、RAG 知识库和正式密码加密。这些属于下一阶段增强项。
