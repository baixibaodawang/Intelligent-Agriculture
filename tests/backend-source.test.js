import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('Spring Boot backend contains layered architecture and SQL schema', () => {
  const files = [
    'docs/ARCHITECTURE.md',
    'docs/API.md',
    'docs/FILE_STRUCTURE.md',
    'backend/pom.xml',
    'backend/src/main/java/com/agri/AgriApplication.java',
    'backend/src/main/java/com/agri/controller/AuthController.java',
    'backend/src/main/java/com/agri/controller/DashboardController.java',
    'backend/src/main/java/com/agri/controller/DeviceController.java',
    'backend/src/main/java/com/agri/controller/AlertController.java',
    'backend/src/main/java/com/agri/controller/MonitorController.java',
    'backend/src/main/java/com/agri/controller/CourseController.java',
    'backend/src/main/java/com/agri/controller/AiController.java',
    'backend/src/main/java/com/agri/service/AuthService.java',
    'backend/src/main/java/com/agri/mapper/UserMapper.java',
    'backend/src/main/java/com/agri/mapper/DeviceMapper.java',
    'backend/src/main/java/com/agri/mapper/AlertMapper.java',
    'backend/src/main/resources/sql/schema.sql',
  ]

  for (const file of files) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }
})

test('database schema covers production MVP domains', () => {
  const schema = read('backend/src/main/resources/sql/schema.sql')

  for (const table of [
    'sys_user',
    'farm_site',
    'iot_device',
    'environment_data',
    'alert_event',
    'course',
    'course_lesson',
    'qa_record',
    'practice_activity',
  ]) {
    assert.match(schema, new RegExp(`create table ${table}`), `${table} table should exist`)
  }
})

test('architecture docs describe architecture, APIs, UI architecture, and extensibility', () => {
  const architecture = read('docs/ARCHITECTURE.md')
  const api = read('docs/API.md')
  const structure = read('docs/FILE_STRUCTURE.md')

  assert.match(architecture, /系统架构/)
  assert.match(architecture, /MVP/)
  assert.match(architecture, /可扩展/)
  assert.match(api, /POST \/api\/auth\/login/)
  assert.match(api, /GET \/api\/dashboard\/overview/)
  assert.match(api, /GET \/api\/monitor\/stream/)
  assert.match(structure, /client\/src\/views/)
  assert.match(structure, /backend\/src\/main\/java/)
})

test('backend reserves MQTT and third-party AI integration points', () => {
  const mqtt = read('backend/src/main/java/com/agri/mqtt/MqttSubscriber.java')
  const ai = read('backend/src/main/java/com/agri/application/ai/AiUseCase.java')
  const monitor = read('backend/src/main/java/com/agri/controller/MonitorController.java')

  assert.match(mqtt, /MqttClient/)
  assert.match(mqtt, /sensor\/agriculture/)
  assert.match(ai, /AI图像识别/)
  assert.match(ai, /AI大模型/)
  assert.match(monitor, /SseEmitter/)
})
