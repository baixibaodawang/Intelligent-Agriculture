# 生产 Bug 调查：AI 问答输入边界

## 代码功能

AI 农技助手通过 `/api/ai/chat` 接收用户问题，后端生成模拟回答并把问答记录写入 `qa_record`。前端在 `AiHelperView.vue` 中提交问题，`client/src/api/ai.js` 负责调用后端，并在后端不可用时保留演示兜底。

## 问题所在

接口缺少后端输入校验：

- 请求体 `{}` 会让 `question` 变成 `null`。
- 空白字符串 `"   "` 会被当成合法问题。
- 超过数据库字段长度的问题可能触发数据库异常。
- 空图片文件会被识别接口当成正常图片处理。

## 失败原因

根本原因不是数据库表设计，而是业务边界错误：`AiService.chat` 在写数据库之前没有规范化和校验输入，导致数据库 `NOT NULL` 约束成为最后一道防线。线上表现是用户得到 500，日志出现 `Column 'question' cannot be null`，并且空白问题会产生无意义问答记录。

前端也存在一个次级风险：API 兜底逻辑原先会 catch 所有错误，后端业务拒绝也可能被模拟回答掩盖。

## 边界情况

已覆盖并修复：

- `question == null`：返回业务错误。
- `question.trim()` 为空：返回业务错误。
- `question.trim().length() > 1000`：返回业务错误，避免超过数据库字段。
- 有前后空格的正常问题：自动 trim 后入库和回答。
- 空图片文件：返回业务错误。
- 后端业务错误：前端不再 mock 掩盖，页面展示错误提示。
- 后端完全不可用：前端仍可按演示模式使用 mock 数据。

## 修复后的生产级代码

关键修复点：

- `backend/src/main/java/com/agri/service/AiService.java`
  - 增加 `normalizeQuestion`。
  - 在写入 `qa_record` 之前拒绝非法输入。
  - 图片识别拒绝空文件。
- `backend/src/main/java/com/agri/common/Result.java`
  - 增加 `badRequest`，业务错误使用 `code=400`。
- `backend/src/main/java/com/agri/exception/GlobalExceptionHandler.java`
  - `IllegalArgumentException` 返回 400 业务错误。
  - 未知异常只返回通用文案，详细异常写日志。
- `client/src/api/fallback.js`
  - 仅网络不可用时走 mock fallback。
- `client/src/api/request.js`
  - 后端业务错误标记为 `isBusinessError`。
- `client/src/views/AiHelperView.vue`
  - 前端增加 1000 字符限制。
  - 捕获并展示后端业务错误。

## 验证

- `mvn test -Dtest=AiServiceTest,ResultTest`
- `mvn test`
- `npm.cmd test --prefix client`
- `node --test tests/backend-source.test.js tests/refactor-source.test.js`
- `npm.cmd run build --prefix client`
- 接口烟测：
  - `{}` 返回 `code=400`
  - 空白问题返回 `code=400`
  - 正常问题返回 `code=200`

