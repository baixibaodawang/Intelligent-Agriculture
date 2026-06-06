# 智慧农业 AI 科普助学平台

这是一个前后端分离的创业 MVP 级全栈项目，面向“技术落地 + 科普育人 + 乡村振兴”的智慧农业助学场景。

## 技术栈

- 前端：Vue3 + Vite + Element Plus + Vue Router + Pinia + Axios + ECharts
- 后端：Java 8 + Spring Boot 2.7 + MyBatis + MySQL
- 实时数据：MQTT 订阅物联网设备数据，后端通过 SSE 推送到前端
- AI 能力：后端保留 AI 图像识别和 AI 大模型问答集成位置，当前使用模拟返回

## 默认账号

```text
账号：admin
密码：123456
```

前端在 Java 后端未启动时会走演示兜底登录，方便先看 UI；后端启动后会调用 `/api/auth/login` 走数据库校验。

## 项目结构

```text
client/   Vue3 前端应用
backend/  Spring Boot 后端应用
docs/     架构、API、文件结构文档
tests/    后端结构与文档检查测试
```

详细说明：

- [系统架构](docs/ARCHITECTURE.md)
- [API 端点](docs/API.md)
- [文件结构](docs/FILE_STRUCTURE.md)

## 数据库初始化

1. 确认本机已安装 MySQL。
2. 执行 SQL：

```sql
source backend/src/main/resources/sql/schema.sql;
```

或者把 `backend/src/main/resources/sql/schema.sql` 内容复制到 Navicat / DataGrip / MySQL 命令行执行。

3. 修改数据库账号密码：

```yaml
backend/src/main/resources/application.yml
```

默认配置：

```yaml
spring:
  datasource:
    url: jdbc:mysql://127.0.0.1:3306/agri_ai_platform?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai&useSSL=false
    username: root
    password: root
```

## 启动后端

本机需要安装 Maven。当前环境检测到 Java 8，但没有检测到 `mvn`，所以本机暂未执行 Maven 编译。

安装 Maven 后运行：

```bash
cd backend
mvn spring-boot:run
```

后端地址：

```text
http://127.0.0.1:8080
```

## 启动前端

```bash
npm.cmd install --prefix client --cache .npm-cache
npm.cmd run dev --prefix client
```

前端地址：

```text
http://127.0.0.1:5173/login
```

## 核心 API

- `POST /api/auth/login`：登录
- `GET /api/dashboard/overview`：首页总览
- `GET /api/monitor/latest`：最新环境数据
- `GET /api/monitor/history`：近 7 条历史数据
- `GET /api/monitor/stream`：SSE 实时数据流
- `POST /api/monitor/control`：设备控制占位
- `GET /api/devices`：设备清单
- `POST /api/devices/{id}/command`：设备指令占位
- `GET /api/alerts`：告警列表
- `POST /api/alerts/{id}/resolve`：处理告警
- `GET /api/courses`：课程列表
- `POST /api/ai/recognize`：AI 图像识别占位
- `POST /api/ai/chat`：AI 农技问答占位

## MQTT 对接

配置文件：

```yaml
mqtt:
  enabled: true
  broker: tcp://127.0.0.1:1883
  client-id: agri-ai-platform-server
  topic: sensor/agriculture
```

默认设备上报 Topic：

```text
sensor/agriculture
```

Payload 示例：

```json
{
  "siteId": 1,
  "deviceId": 1,
  "airTemperature": 26.4,
  "airHumidity": 68,
  "soilHumidity": 42,
  "lightIntensity": 18600,
  "co2": 430,
  "ph": 6.7
}
```

后端收到 MQTT 数据后写入 `environment_data`，并通过 `/api/monitor/stream` 推送给前端。

## 验证命令

```bash
node --test tests/backend-source.test.js
npm.cmd test --prefix client
npm.cmd run build --prefix client
```

## 后续扩展

- 登录认证：把演示 token 替换成 JWT，增加角色权限和多租户。
- 物联网：把控制占位接口改为 MQTT 指令发布，增加设备影子和阈值策略。
- AI：在 `AiService` 接入 DeepSeek、农业知识库 RAG、病虫害图像识别模型。
- 课程：增加学习进度、测验、证书、实践活动打卡。
- 运营后台：增加课程管理、设备管理、告警处理、项目成效统计。

