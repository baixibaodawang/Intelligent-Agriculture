import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('front-end registers only used Element Plus components and avoids full CSS bundle', () => {
  assert.equal(existsSync(new URL('../client/src/plugins/element-plus.js', import.meta.url)), true)

  const main = read('client/src/main.js')
  const bootstrap = read('client/src/app/bootstrap.js')
  const plugin = read('client/src/plugins/element-plus.js')

  assert.doesNotMatch(main, /import ElementPlus from 'element-plus'/)
  assert.doesNotMatch(main, /element-plus\/dist\/index\.css/)
  assert.doesNotMatch(plugin, /from 'element-plus'/)
  assert.match(bootstrap, /installElementPlus/)
  assert.match(plugin, /ElButton/)
  assert.match(plugin, /ElTable/)
  assert.match(plugin, /theme-chalk\/base\.css/)
  assert.doesNotMatch(plugin, /element-plus\/dist\/index\.css/)
})

test('monitor chart uses tree-shaken ECharts modules and throttles expensive updates', () => {
  const monitor = read('client/src/views/MonitorView.vue')

  assert.doesNotMatch(monitor, /import \* as echarts from 'echarts'/)
  assert.match(monitor, /from 'echarts\/core'/)
  assert.match(monitor, /LineChart/)
  assert.match(monitor, /CanvasRenderer/)
  assert.match(monitor, /requestAnimationFrame/)
  assert.doesNotMatch(monitor, /updateRealtimeData\(payload\)\s*\n\s*renderChart\(\)/)
})

test('front-end reuses recent system health and monitor data to reduce duplicate requests', () => {
  const systemApi = read('client/src/api/system.js')
  const store = read('client/src/stores/device.js')

  assert.match(systemApi, /SYSTEM_HEALTH_CACHE_TTL/)
  assert.match(systemApi, /pendingHealthRequest/)
  assert.match(store, /MONITOR_DATA_CACHE_TTL/)
  assert.match(store, /monitorLoadedAt/)
})

test('backend pushes history ordering to SQL instead of reversing in Java memory', () => {
  const mapper = read('backend/src/main/java/com/agri/mapper/EnvironmentDataMapper.java')
  const service = read('backend/src/main/java/com/agri/service/MonitorService.java')

  assert.match(mapper, /limit 7\) latest order by created_at asc/)
  assert.doesNotMatch(service, /Collections\.reverse/)
})

test('performance document records bottlenecks and optimization strategy', () => {
  assert.equal(existsSync(new URL('../docs/PERFORMANCE_OPTIMIZATION.md', import.meta.url)), true)
  const doc = read('docs/PERFORMANCE_OPTIMIZATION.md')

  for (const section of ['性能问题', '优化策略', '改进代码', '扩展建议']) {
    assert.match(doc, new RegExp(section))
  }
})
