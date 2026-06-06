# API 端点设计

后端基础地址：`http://127.0.0.1:8080`

统一响应结构：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

## 1. 登录认证

### POST /api/auth/login

账号密码校验。

请求体：

```json
{
  "username": "admin",
  "password": "123456"
}
```

返回：

```json
{
  "token": "demo-token-admin",
  "username": "admin",
  "realName": "平台管理员",
  "role": "ADMIN"
}
```

## 2. 首页总览

### GET /api/dashboard/overview

返回创业 MVP 首页需要的关键数据：最新环境数据、设备数量、告警数量、课程数量、项目行动入口。

## 3. 智慧监测

### GET /api/monitor/latest

返回最新一条环境监测数据。

### GET /api/monitor/history

返回近 7 条历史环境监测数据，用于 ECharts 趋势图。

### GET /api/monitor/stream

SSE 实时数据流。当前由后端在接收到 MQTT 数据后推送给前端。

### POST /api/monitor/control

设备控制占位接口，参数：

- `device`：设备编码或名称。
- `action`：操作动作，例如 `open`、`close`。

后续可改为 MQTT 指令下发、OneNet 或阿里云 IoT 指令转发。

## 4. 设备管理

### GET /api/devices

返回设备清单，包括设备名称、类型、区域、状态、电量和最后在线时间。

### POST /api/devices/{id}/command

设备指令占位接口，当前只返回已接收指令，后续接入 MQTT 发布。

## 5. 告警管理

### GET /api/alerts

返回最近告警事件。

### POST /api/alerts/{id}/resolve

将告警标记为已处理。

## 6. 科普课程

### GET /api/courses

课程列表。

### POST /api/courses

新增课程。

### PUT /api/courses/{id}

更新课程。

### DELETE /api/courses/{id}

删除课程。

## 7. AI 农技助手

### POST /api/ai/recognize

图片识别占位接口，字段名：`file`。后续可接入农业病虫害识别模型。

### POST /api/ai/chat

农业问答接口。

请求体：

```json
{
  "question": "番茄叶片发黄怎么办？"
}
```

当前返回模拟答案，并写入 `qa_record`。

## 8. 系统与缓存

### GET /api/system/health

返回后端运行状态、数据库连通性、缓存提供方、Java 与操作系统信息。前端顶部状态会调用该接口判断“后端在线 / 后端降级 / 后端离线”。

返回示例：

```json
{
  "status": "UP",
  "appName": "智慧农业AI科普助学平台",
  "database": "UP",
  "cacheProvider": "CaffeineCacheManager",
  "javaVersion": "1.8.0_431",
  "osName": "Windows 11",
  "timestamp": 1780000000000
}
```

### GET /api/system/cache

返回当前缓存提供方、缓存组数量、默认 TTL 和缓存组名称。

### POST /api/system/cache/clear

清理所有本地缓存。当前用于开发和运维验证，后续接入管理权限后再开放给后台管理员。
