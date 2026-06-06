import request from './request'
import { shouldUseMockFallback } from './fallback'
import { mockHistoryData, mockLatestData } from './mockData'

export async function getLatestMonitorData() {
  try {
    return await request.get('/monitor/latest', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return mockLatestData
  }
}

export async function getMonitorHistory() {
  try {
    return await request.get('/monitor/history', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return mockHistoryData
  }
}

export function openMonitorStream(onMessage) {
  // MQTT 实时数据通常由后端订阅后转为 SSE/WebSocket 推送给前端。
  const source = new EventSource('/api/monitor/stream')
  source.onmessage = (event) => onMessage(JSON.parse(event.data))
  source.onerror = () => source.close()
  return source
}
