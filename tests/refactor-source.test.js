import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('refactor deliverables document architecture risks and strategy', () => {
  assert.equal(existsSync(new URL('../docs/CODEBASE_REVIEW.md', import.meta.url)), true)
  const doc = read('docs/CODEBASE_REVIEW.md')

  for (const section of ['架构总结', '问题区域', '重构策略', '改进代码']) {
    assert.match(doc, new RegExp(section))
  }
})

test('front-end separates mock data, storage, and monitor normalization', () => {
  for (const file of [
    'client/src/api/mockData.js',
    'client/src/utils/storage.js',
    'client/src/utils/monitorData.js',
  ]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }

  const monitor = read('client/src/views/MonitorView.vue')
  assert.doesNotMatch(monitor, /const alarms = \[/)
  assert.doesNotMatch(monitor, /const devices = \[/)
  assert.match(monitor, /resizeHandler/)
  assert.match(monitor, /removeEventListener\('resize'/)
})

test('backend uses response DTOs and sanitized exception handling', () => {
  for (const file of [
    'backend/src/main/java/com/agri/dto/DashboardOverviewResponse.java',
    'backend/src/main/java/com/agri/dto/DashboardNavItem.java',
    'backend/src/main/java/com/agri/dto/AiChatResponse.java',
    'backend/src/main/java/com/agri/dto/AiRecognizeResponse.java',
  ]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }

  const dashboard = read('backend/src/main/java/com/agri/service/DashboardService.java')
  const ai = read('backend/src/main/java/com/agri/service/AiService.java')
  const exceptionHandler = read('backend/src/main/java/com/agri/exception/GlobalExceptionHandler.java')
  const pom = read('backend/pom.xml')

  assert.doesNotMatch(dashboard, /Map<String, Object>/)
  assert.doesNotMatch(ai, /Map<String, Object>/)
  assert.match(exceptionHandler, /LoggerFactory/)
  assert.match(exceptionHandler, /handleIllegalArgument/)
  assert.doesNotMatch(exceptionHandler, /Result\.fail\(exception\.getMessage\(\)\)/)
  assert.match(pom, /<groupId>com\.mysql<\/groupId>/)
  assert.match(pom, /<artifactId>mysql-connector-j<\/artifactId>/)
})

