# 代码库理解与重构报告

## 架构总结

当前项目是一个前后端分离 MVP：

- 前端 `client` 使用 Vue3 + Vite + Element Plus + Vue Router + Pinia + Axios + ECharts。
- 后端 `backend` 使用 Spring Boot + MyBatis + MySQL，预留 MQTT 设备接入和 SSE 实时推送。
- 数据库通过 `schema.sql` 初始化用户、园区、设备、环境数据、告警、课程、问答记录和实践活动。
- 主要数据流是：登录页调用 `/api/auth/login`，业务页通过 Axios 访问 `/api/*`，监测页读取 `/api/monitor/latest`、`/api/monitor/history`、`/api/devices`、`/api/alerts`，后端从 MySQL 读取数据，未来可由 MQTT 写入实时监测数据并通过 SSE 推送到前端。

## 问题区域

1. 结构问题
   - 前端 mock 数据分散在多个 API 文件中，后续改演示数据或接真实接口时容易漏改。
   - 监测页曾同时维护静态设备、静态告警和 store 数据，页面与数据源边界不清晰。
   - 后端总览和 AI 接口使用 `Map<String, Object>` 返回，字段完全靠字符串约定，重构和联调风险较高。

2. 重复代码
   - 登录存储 key 在请求拦截器和 Pinia store 中重复出现。
   - 设备状态、告警等级、历史数据日期格式都缺少统一转换层。
   - 多个 API 文件各自写兜底 mock 数据，重复了“接口失败时返回演示数据”的模式。

3. 性能瓶颈
   - 监测页使用 ECharts，构建产物较大；短期可接受，后续可按需引入 ECharts 模块或拆分 chunk。
   - `DashboardService` 当前通过多个 count 查询组成总览，MVP 够用；数据量变大后可改为聚合 SQL 或缓存。
   - 监测页原先注册匿名 resize 回调，卸载时无法移除，页面反复进入可能产生监听器积累。

4. 可维护性风险
   - 全局异常处理直接返回底层异常消息，数据库错误、SQL 细节会暴露给前端。
   - Maven MySQL 依赖使用旧坐标，会出现 relocation warning。
   - 前端没有统一格式化后端监测数据，后端返回 `createdAt` 时图表横轴会出现空值。

## 重构策略

本轮重构保持功能不变，只提升边界清晰度：

- 前端新增 `mockData.js` 集中管理演示数据。
- 前端新增 `storage.js` 统一登录用户持久化，避免 magic string 分散。
- 前端新增 `monitorData.js` 统一处理后端历史数据、设备状态、告警等级的展示格式。
- 监测页改为消费 Pinia store 中的设备和告警，移除页面内硬编码数据。
- 监测页 resize 监听改为命名函数，组件卸载时主动移除。
- 后端新增 Dashboard 和 AI 响应 DTO，减少 `Map<String, Object>` 的字符串字段风险。
- 后端全局异常处理改为记录日志并返回通用错误文案，业务参数错误仍保留明确提示。
- Maven MySQL 依赖改为 `com.mysql:mysql-connector-j`。

## 改进代码

核心改动文件：

- `client/src/api/mockData.js`
- `client/src/utils/storage.js`
- `client/src/utils/monitorData.js`
- `client/src/stores/device.js`
- `client/src/stores/user.js`
- `client/src/views/MonitorView.vue`
- `backend/src/main/java/com/agri/dto/DashboardOverviewResponse.java`
- `backend/src/main/java/com/agri/dto/DashboardNavItem.java`
- `backend/src/main/java/com/agri/dto/AiChatResponse.java`
- `backend/src/main/java/com/agri/dto/AiRecognizeResponse.java`
- `backend/src/main/java/com/agri/service/DashboardService.java`
- `backend/src/main/java/com/agri/service/AiService.java`
- `backend/src/main/java/com/agri/exception/GlobalExceptionHandler.java`
- `backend/pom.xml`

功能保持不变：登录、首页、监测、AI 助手、课程、关于页面和原后端接口路径都保留。前端仍然支持“后端不可用时的演示兜底”，后端接口返回 JSON 结构也保持 `code/message/data`。

