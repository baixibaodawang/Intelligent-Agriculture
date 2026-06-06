import request from './request'
import { shouldUseMockFallback } from './fallback'

export async function loginApi(form) {
  try {
    return await request.post('/auth/login', form, { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    // 演示兜底：Java 后端未启动时，仍可用 admin / 123456 进入系统查看前端页面。
    if (form.username === 'admin' && form.password === '123456') {
      return {
        id: 1,
        username: 'admin',
        realName: '平台管理员',
        role: 'ADMIN',
        token: 'mock-token-admin',
      }
    }
    throw error
  }
}
