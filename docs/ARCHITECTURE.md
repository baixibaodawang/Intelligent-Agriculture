# 智慧农业 AI 科普助学平台系统架构

## 1. 产品定位

本项目按真实创业 MVP 设计，目标不是一次性堆满功能，而是先交付一个可运行、可演示、可扩展的基础版本。平台服务三类核心用户：

- 学生与教师：完成农业科技科普、课程学习、实践活动记录。
- 农户与合作社：查看环境数据、获取 AI 农技问答、接入轻量化设备。
- 运营与合作方：展示项目价值、沉淀课程资源、管理设备和告警。

## 2. 系统架构

```mermaid
flowchart LR
  Browser["Vue3 前端应用"] --> Gateway["Axios API 层"]
  Gateway --> Spring["Spring Boot 后端"]
  Spring --> MySQL["MySQL 数据库"]
  Spring --> SSE["SSE 实时推送"]
  MQTT["MQTT Broker / 物联网设备"] --> Spring
  Spring --> AI["第三方 AI 服务占位"]
  SSE --> Browser
```

系统采用前后端分离架构：

- 前端负责登录、页面路由、数据可视化、AI 助手交互、课程展示和设备操作入口。
- 后端负责账号校验、业务接口、数据库访问、MQTT 设备数据接入、SSE 实时推送和第三方 AI 调用占位。
- 数据库保存用户、园区、设备、环境数据、告警、课程、课程章节、问答记录、实践活动等 MVP 核心数据。

## 3. MVP 模块边界

| 模块 | MVP 能力 | 后续扩展 |
| --- | --- | --- |
| 登录认证 | 账号密码校验、前端登录状态保存 | JWT、RBAC、菜单权限、多租户 |
| 首页总览 | 项目介绍、核心指标、入口导航 | 运营后台、项目成效报表 |
| 智慧监测 | 最新数据、历史趋势、SSE 推送 | 多园区、多设备、阈值策略、远程控制闭环 |
| AI 农技助手 | 图片识别占位、文本问答占位、问答记录 | DeepSeek/RAG、病虫害模型、知识库检索 |
| 科普课程 | 课程列表、视频容器、课程章节模型 | 学习进度、测验、证书、实践学分 |
| 设备与告警 | 设备清单、控制占位、告警列表 | MQTT 指令下发、自动化策略、维修工单 |

## 4. 数据流设计

1. 用户在 `/login` 登录，前端保存用户临时信息。
2. 前端通过 Axios 请求 `/api/dashboard/overview` 获取首页总览。
3. 监测页读取 `/api/monitor/latest` 和 `/api/monitor/history`，ECharts 绘制趋势图。
4. 前端连接 `/api/monitor/stream`，后端通过 SSE 推送 MQTT 设备上报的新传感器数据。
5. AI 页面调用 `/api/ai/recognize` 和 `/api/ai/chat`，当前返回模拟结果，并在代码中保留第三方 AI 图像识别和 AI 大模型调用位置。
6. 课程页调用 `/api/courses`，后续可扩展章节、学习记录和证书。

## 5. 可扩展设计

- 横向扩展园区：通过 `farm_site` 与 `iot_device` 建立场景模型，不把数据写死在单一温室。
- 实时数据扩展：当前使用 MQTT 订阅 + SSE 推送，未来可替换为 WebSocket 或消息队列。
- AI 能力扩展：`AiService` 是唯一 AI 服务边界，后续接入 DeepSeek、农业知识库 RAG、病虫害视觉模型时不影响前端页面。
- 数据权限扩展：当前只做基础登录，未来可以在 `sys_user.role` 上扩展管理员、教师、农户、学生等角色。
- 业务模块扩展：课程、实践活动、设备、告警均已独立成表，便于继续做后台 CRUD、审核、统计分析。

## 6. 清洁架构演进

当前 active 后端调用链已经演进为：

`Controller -> Application Use Case -> Domain Repository Interface -> Infrastructure Repository -> MyBatis Mapper`

旧 `controller/service` 路径保留为兼容入口，新功能优先进入 `interfaces/application/domain/infrastructure`。前端入口也开始从横向目录过渡到 `app/shared/features/pages`，保持页面行为不变的同时减少模块耦合。
