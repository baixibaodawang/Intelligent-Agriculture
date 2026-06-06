import { defineStore } from 'pinia'
import { loginApi } from '../api/auth'
import { clearStoredUser, getStoredUser, setStoredUser } from '../utils/storage'

const initialUser = getStoredUser()

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: initialUser,
    token: initialUser?.token || '',
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token),
  },
  actions: {
    async login(form) {
      // 优先调用后端登录接口；如果 Java 后端未启动，API 层会返回演示账号结果。
      const result = await loginApi(form)
      this.userInfo = result
      this.token = result.token
      setStoredUser(result)
      return result
    },
    startDemoSession() {
      const result = {
        id: 1,
        username: 'admin',
        realName: '平台管理员',
        token: 'local-demo-token',
      }
      this.userInfo = result
      this.token = result.token
      setStoredUser(result)
    },
    logout() {
      this.userInfo = null
      this.token = ''
      clearStoredUser()
    },
  },
})
