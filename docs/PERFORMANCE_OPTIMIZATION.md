# 性能优化建议与改进记录

## 性能问题

1. 前端入口包过大  
   原因是 `main.js` 使用 `app.use(ElementPlus)` 全量注册组件，并引入 `element-plus/dist/index.css`。对于登录页、首页这类轻页面，会提前加载大量暂时用不到的组件与样式。

2. 监测页图表依赖过重  
   原监测页使用 `import * as echarts from 'echarts'`，会把 ECharts 大量图表能力打进监测页 chunk。当前页面只需要折线图、坐标网格、提示框、图例和 Canvas 渲染器。

3. 实时消息触发不必要重绘  
   SSE 收到实时传感器数据后，原实现会立即调用 `renderChart()`。但实时消息只更新指标卡，历史趋势数组没有变化，重复重绘 ECharts 会浪费 CPU。

4. 路由切换产生重复请求  
   系统健康检查和监测页数据每次页面挂载都会请求。短时间往返页面时，数据变化概率低，重复请求会增加接口压力。

5. 后端历史数据有一次无意义内存处理  
   原查询按 `created_at desc limit 7` 返回后，再在 Java 中 `Collections.reverse`。数据量不大，但这是可以交给数据库索引和排序完成的工作。

## 优化策略

- Element Plus 由全量注册改为按需注册实际使用组件，并只引入对应组件 CSS。
- ECharts 改为模块化导入 `echarts/core`、`LineChart`、`GridComponent`、`TooltipComponent`、`LegendComponent`、`CanvasRenderer`。
- 图表 resize 使用 `requestAnimationFrame` 合并，避免窗口变化时高频调用 `chart.resize()`。
- SSE 实时数据只更新指标卡，不再重绘历史趋势图；趋势图由初次加载和手动刷新触发。
- 系统健康接口增加 15 秒前端内存缓存，并合并并发中的同类请求。
- 监测页数据增加 10 秒前端短 TTL，减少路由往返时的重复 API 调用。
- 历史数据 SQL 改为子查询取最近 7 条后正序返回，避免 Java 侧反转。
- Vite 对 Vue、Element Plus、ECharts 做 vendor chunk 拆分，提升浏览器缓存复用能力。

## 改进代码

- `client/src/plugins/element-plus.js`：新增 Element Plus 按需注册插件。
- `client/src/main.js`：移除全量 `ElementPlus` 和全量 CSS。
- `client/src/views/MonitorView.vue`：ECharts 模块化导入、图表 resize 节流、SSE 不重复重绘趋势图。
- `client/src/api/system.js`：新增系统健康检查短 TTL 与并发请求复用。
- `client/src/stores/device.js`：新增监测数据短 TTL。
- `client/vite.config.js`：拆分第三方依赖 chunk。
- `backend/src/main/java/com/agri/mapper/EnvironmentDataMapper.java`：历史趋势 SQL 正序返回。
- `backend/src/main/java/com/agri/service/MonitorService.java`：删除 Java 内存反转逻辑。

## 扩展建议

- 生产环境接入 Redis CacheManager，保留当前 `@Cacheable` / `@CacheEvict` 注解即可迁移。
- 监测历史数据量变大后，按 `site_id + created_at` 做分区或冷热归档，查询接口增加 `siteId`、`startTime`、`endTime` 参数。
- SSE 高频推送超过每秒 5 次时，前端可做数据采样或每 1 秒批量刷新一次指标卡。
- 后续若页面继续增多，建议引入组件自动按需导入插件，并对课程视频、图片上传预览做懒加载和对象 URL 释放。
- 上线前增加 Web Vitals、接口耗时日志、慢 SQL 日志和前端 bundle analyzer，用真实数据决定下一轮优化优先级。
