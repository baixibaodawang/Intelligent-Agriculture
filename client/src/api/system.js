import request from './request'
import { shouldUseMockFallback } from './fallback'

const SYSTEM_HEALTH_CACHE_TTL = 15000
let cachedHealth = null
let cachedHealthAt = 0
let pendingHealthRequest = null

const offlineHealth = {
  status: 'OFFLINE',
  appName: '智慧农业AI科普助学平台',
  database: 'UNKNOWN',
  cacheProvider: 'UNKNOWN',
  javaVersion: '',
  osName: '',
  timestamp: Date.now(),
}

// 系统健康检查：用于前端顶部状态展示，后端未启动时返回离线兜底数据。
export async function getSystemHealth() {
  const now = Date.now()
  if (cachedHealth && now - cachedHealthAt < SYSTEM_HEALTH_CACHE_TTL) {
    return cachedHealth
  }
  if (pendingHealthRequest) return pendingHealthRequest

  pendingHealthRequest = fetchSystemHealth()
  try {
    cachedHealth = await pendingHealthRequest
    cachedHealthAt = Date.now()
    return cachedHealth
  } finally {
    pendingHealthRequest = null
  }
}

async function fetchSystemHealth() {
  try {
    return await request.get('/system/health', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return { ...offlineHealth, timestamp: Date.now() }
  }
}

// 缓存信息接口：后续可做运维面板或管理端按钮。
export async function getSystemCacheInfo() {
  return request.get('/system/cache')
}

// 缓存清理接口：当前保留给开发/运维使用，不在普通页面暴露。
export async function clearSystemCache() {
  return request.post('/system/cache/clear')
}
