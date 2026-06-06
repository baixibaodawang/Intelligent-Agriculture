import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../../stores/user'

const LoginPage = () => import('../../pages/LoginPage.vue')
const HomePage = () => import('../../pages/HomePage.vue')
const MonitorPage = () => import('../../pages/MonitorPage.vue')
const AiHelperPage = () => import('../../pages/AiHelperPage.vue')
const EncyclopediaPage = () => import('../../pages/EncyclopediaPage.vue')
const CoursePage = () => import('../../pages/CoursePage.vue')
const AboutPage = () => import('../../pages/AboutPage.vue')

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginPage, meta: { public: true } },
  { path: '/home', name: 'home', component: HomePage, meta: { title: '首页' } },
  { path: '/monitor', name: 'monitor', component: MonitorPage, meta: { title: '智慧农场监测' } },
  { path: '/aiHelper', name: 'aiHelper', component: AiHelperPage, meta: { title: 'AI农技助手' } },
  { path: '/encyclopedia', name: 'encyclopedia', component: EncyclopediaPage, meta: { title: '农业百科' } },
  { path: '/course', name: 'course', component: CoursePage, meta: { title: '科普课程中心' } },
  { path: '/about', name: 'about', component: AboutPage, meta: { title: '关于我们' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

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
