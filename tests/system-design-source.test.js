import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('system design deliverables and system module files exist', () => {
  for (const file of [
    'docs/SYSTEM_DESIGN.md',
    'backend/src/main/java/com/agri/config/CacheConfig.java',
    'backend/src/main/java/com/agri/controller/SystemController.java',
    'backend/src/main/java/com/agri/service/SystemService.java',
    'backend/src/main/java/com/agri/dto/SystemHealthResponse.java',
    'backend/src/main/java/com/agri/dto/CacheInfoResponse.java',
    'client/src/api/system.js',
  ]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }
})

test('backend declares cache dependencies and enables Spring Cache', () => {
  const pom = read('backend/pom.xml')
  const cacheConfig = read('backend/src/main/java/com/agri/config/CacheConfig.java')

  assert.match(pom, /spring-boot-starter-cache/)
  assert.match(pom, /caffeine/)
  assert.match(cacheConfig, /@EnableCaching/)
  assert.match(cacheConfig, /CaffeineCacheManager/)
})

test('read-heavy services use cache annotations and write paths evict stale data', () => {
  const course = read('backend/src/main/java/com/agri/application/course/CourseUseCase.java')
  const device = read('backend/src/main/java/com/agri/application/device/DeviceUseCase.java')
  const alert = read('backend/src/main/java/com/agri/application/alert/AlertUseCase.java')
  const dashboard = read('backend/src/main/java/com/agri/application/dashboard/DashboardUseCase.java')
  const monitor = read('backend/src/main/java/com/agri/application/monitor/MonitorUseCase.java')

  assert.match(course, /@Cacheable/)
  assert.match(course, /@CacheEvict/)
  assert.match(device, /@Cacheable/)
  assert.match(alert, /@Cacheable/)
  assert.match(alert, /@CacheEvict/)
  assert.match(dashboard, /@Cacheable/)
  assert.match(monitor, /@Cacheable/)
  assert.match(monitor, /@CacheEvict/)
})

test('database schema adds query indexes for dashboard and monitoring hot paths', () => {
  const schema = read('backend/src/main/resources/sql/schema.sql')

  assert.match(schema, /idx_environment_site_created_at/)
  assert.match(schema, /idx_alert_resolved_created_at/)
  assert.match(schema, /idx_device_status/)
})

test('API docs and frontend expose system health and cache operations', () => {
  const api = read('docs/API.md')
  const systemApi = read('client/src/api/system.js')
  const layout = read('client/src/components/AppLayout.vue')

  assert.match(api, /GET \/api\/system\/health/)
  assert.match(api, /GET \/api\/system\/cache/)
  assert.match(api, /POST \/api\/system\/cache\/clear/)
  assert.match(systemApi, /getSystemHealth/)
  assert.match(systemApi, /getSystemCacheInfo/)
  assert.match(layout, /system-health/)
  assert.match(layout, /getSystemHealth/)
})
