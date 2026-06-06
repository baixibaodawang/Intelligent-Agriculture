import request from './request'
import { shouldUseMockFallback } from './fallback'
import { mockAlerts } from './mockData'

export async function getAlerts() {
  try {
    return await request.get('/alerts', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return mockAlerts
  }
}

export async function resolveAlert(id) {
  try {
    return await request.post(`/alerts/${id}/resolve`)
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return '模拟处理完成'
  }
}
