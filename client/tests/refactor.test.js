import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeAlertRows, normalizeDeviceRows, normalizeHistoryData } from '../src/utils/monitorData.js'

test('normalizes monitor history from backend records and mock records', () => {
  const rows = normalizeHistoryData([
    { createdAt: '2026-05-28T17:29:50', airTemperature: 25, airHumidity: 71, soilHumidity: 47 },
    { date: '周二', airTemperature: 26, airHumidity: 70, soilHumidity: 46 },
  ])

  assert.equal(rows[0].date, '05-28')
  assert.equal(rows[1].date, '周二')
})

test('normalizes device and alert rows for monitor page tables', () => {
  const devices = normalizeDeviceRows([
    { id: 7, deviceName: '温室环境监测节点', areaName: 'A区番茄架', status: 'ONLINE', batteryLevel: 92 },
  ])
  const alerts = normalizeAlertRows([
    { level: 'CRITICAL', title: '露天监测节点离线', content: '超过2小时未上报数据', createdAt: '2026-05-28T17:00:00' },
  ])

  assert.equal(devices[0].id, 7)
  assert.equal(devices[0].name, '温室环境监测节点')
  assert.equal(devices[0].area, 'A区番茄架')
  assert.equal(devices[0].status, '在线')
  assert.equal(devices[0].battery, '92%')
  assert.equal(devices[0].rawStatus, 'ONLINE')
  assert.equal(devices[0].batteryLevel, 92)
  assert.equal(alerts[0].level, '严重')
  assert.equal(alerts[0].text, '露天监测节点离线：超过2小时未上报数据')
  assert.equal(alerts[0].time, '17:00')
})

test('normalizes alerts with a fallback time when backend omits createdAt', () => {
  const alerts = normalizeAlertRows([{ level: 'WARN', title: '补光灯需要维护', content: '连续30分钟未响应' }])

  assert.equal(alerts[0].level, '预警')
  assert.match(alerts[0].time, /^\d{2}:\d{2}$/)
})
