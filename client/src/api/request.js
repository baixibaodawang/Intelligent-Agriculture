import axios from 'axios'
import { ElMessage } from 'element-plus/es/components/message/index.mjs'
import { getStoredUser } from '../utils/storage'

// 后端基础地址。开发环境通过 Vite 代理转发到 Spring Boot：/api -> http://127.0.0.1:8080。
export const request = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

// 预留不同第三方服务地址，后续可按需替换。
export const iotRequest = axios.create({ baseURL: '/iot-api', timeout: 15000 })
export const aiRequest = axios.create({ baseURL: '/ai-api', timeout: 30000 })

request.interceptors.request.use((config) => {
  const user = getStoredUser()
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`
  }
  return config
})

request.interceptors.response.use(
  (response) => {
    const data = response.data
    if (data && Object.prototype.hasOwnProperty.call(data, 'code')) {
      if (data.code !== 200) {
        const businessError = new Error(data.message || '请求失败')
        businessError.isBusinessError = true
        businessError.response = response
        if (!response.config.silent) {
          ElMessage.error(data.message || '请求失败')
        }
        return Promise.reject(businessError)
      }
      return data.data
    }
    return data
  },
  (error) => {
    if (!error.config?.silent) {
      ElMessage.error(error.response?.data?.message || error.message || '网络异常')
    }
    return Promise.reject(error)
  },
)

export default request
