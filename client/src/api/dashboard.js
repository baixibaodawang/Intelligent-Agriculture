import request from './request'
import { shouldUseMockFallback } from './fallback'
import { mockOverview } from './mockData'

export async function getDashboardOverview() {
  try {
    return await request.get('/dashboard/overview', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return mockOverview
  }
}
