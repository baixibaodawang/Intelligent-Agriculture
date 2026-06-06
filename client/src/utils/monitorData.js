const DEVICE_STATUS_LABELS = {
  ONLINE: '在线',
  OFFLINE: '离线',
  MAINTENANCE: '维护',
}

const ALERT_LEVEL_LABELS = {
  INFO: '提示',
  WARN: '预警',
  CRITICAL: '严重',
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function parseDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function formatDateLabel(value) {
  const date = parseDate(value)
  if (!date) return value || ''
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function formatTimeLabel(value) {
  const date = parseDate(value) || new Date()
  if (!date) return ''
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function normalizeHistoryData(rows = []) {
  return rows.map((row) => ({
    ...row,
    date: row.date || formatDateLabel(row.createdAt),
  }))
}

export function normalizeDeviceRows(rows = []) {
  return rows.map((row) => ({
    id: row.id,
    deviceCode: row.deviceCode || '',
    deviceType: row.deviceType || '',
    rawStatus: row.rawStatus || row.status || '',
    batteryLevel: row.batteryLevel,
    name: row.name || row.deviceName || '--',
    area: row.area || row.areaName || row.siteName || '--',
    status: DEVICE_STATUS_LABELS[row.status] || row.status || '--',
    battery: row.battery || (row.batteryLevel === null || row.batteryLevel === undefined ? '--' : `${row.batteryLevel}%`),
  }))
}

export function normalizeAlertRows(rows = []) {
  return rows.map((row) => ({
    level: ALERT_LEVEL_LABELS[row.level] || row.level || '提示',
    text: row.text || [row.title, row.content].filter(Boolean).join('：') || '--',
    time: row.time || formatTimeLabel(row.createdAt),
  }))
}
