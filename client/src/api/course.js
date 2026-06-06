import request from './request'
import { shouldUseMockFallback } from './fallback'
import { mockCourses } from './mockData'

export async function getCourses() {
  try {
    return await request.get('/courses', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return mockCourses
  }
}
