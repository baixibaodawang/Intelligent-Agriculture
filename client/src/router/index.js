import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

// 兼容入口：运行时新入口位于 src/app/router/index.js，本文件保留给旧测试和旧导入路径。
const LoginView = () => import('../views/LoginView.vue')
const HomeView = () => import('../views/HomeView.vue')
const MonitorView = () => import('../views/MonitorView.vue')
const AiHelperView = () => import('../views/AiHelperView.vue')
const EncyclopediaView = () => import('../views/EncyclopediaView.vue')
const CourseView = () => import('../views/CourseView.vue')
const AboutView = () => import('../views/AboutView.vue')

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginView, meta: { public: true } },
  { path: '/home', name: 'home', component: HomeView, meta: { title: '首页' } },
  { path: '/monitor', name: 'monitor', component: MonitorView, meta: { title: '智慧农场监测' } },
  { path: '/aiHelper', name: 'aiHelper', component: AiHelperView, meta: { title: 'AI农技助手' } },
  { path: '/encyclopedia', name: 'encyclopedia', component: EncyclopediaView, meta: { title: '农业百科' } },
  { path: '/course', name: 'course', component: CourseView, meta: { title: '科普课程中心' } },
  { path: '/about', name: 'about', component: AboutView, meta: { title: '关于我们' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 简单登录守卫：没有 token 时只能访问登录页，适合基础业务框架。
router.beforeEach((to) => {
  const userStore = useUserStore()
  const isLoggedIn = userStore.isLoggedIn

  if (!to.meta.public && !isLoggedIn) {
    // 本地演示阶段允许直接打开任意业务页，避免刷新或复制链接后被登录态拦住。
    userStore.startDemoSession()
    return true
  }

  if (to.path === '/login' && isLoggedIn) {
    return '/home'
  }

  return true
})

export default router
