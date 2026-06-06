<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { DataLine, HomeFilled, InfoFilled, Monitor, Notebook, Reading, Service } from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'
import { getSystemHealth } from '../api/system'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const systemHealth = ref({ status: 'CHECKING', database: 'UNKNOWN' })

const menus = [
  { path: '/home', title: '平台首页', sub: '项目总览', icon: HomeFilled },
  { path: '/monitor', title: '智慧农场', sub: '实时监测', icon: Monitor },
  { path: '/aiHelper', title: 'AI农技', sub: '识别问答', icon: Service },
  { path: '/encyclopedia', title: '农业百科', sub: '虫害作物', icon: Notebook },
  { path: '/course', title: '科普课程', sub: '教学资源', icon: Reading },
  { path: '/about', title: '关于项目', sub: '理念团队', icon: InfoFilled },
]

const currentTitle = computed(() => route.meta.title || '平台首页')
const systemHealthText = computed(() => {
  if (systemHealth.value.status === 'UP') return '后端在线'
  if (systemHealth.value.status === 'DEGRADED') return '后端降级'
  if (systemHealth.value.status === 'OFFLINE') return '后端离线'
  return '检查中'
})
const systemHealthClass = computed(() => ({
  online: systemHealth.value.status === 'UP',
  warn: systemHealth.value.status === 'DEGRADED',
  offline: systemHealth.value.status === 'OFFLINE',
}))

onMounted(async () => {
  systemHealth.value = await getSystemHealth()
})

function logout() {
  userStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="layout-shell">
    <aside class="layout-sidebar">
      <div class="layout-brand" @click="router.push('/home')">
        <div class="brand-logo">
          <el-icon><DataLine /></el-icon>
        </div>
        <div>
          <strong>智慧农业AI</strong>
          <span>科普助学平台</span>
        </div>
      </div>

      <nav class="layout-menu">
        <RouterLink
          v-for="menu in menus"
          :key="menu.path"
          :to="menu.path"
          :class="{ active: route.path === menu.path }"
          @click="router.push(menu.path)"
        >
          <el-icon><component :is="menu.icon" /></el-icon>
          <span>
            <strong>{{ menu.title }}</strong>
            <small>{{ menu.sub }}</small>
          </span>
        </RouterLink>
      </nav>

      <div class="sidebar-card">
        <b>今日平台状态</b>
        <p>课程资源、监测看板、AI助手均可演示，后端接口已预留真实接入。</p>
      </div>
    </aside>

    <section class="layout-content">
      <header class="layout-topbar">
        <div>
          <span class="topbar-breadcrumb">智慧农业AI科普助学平台 / {{ currentTitle }}</span>
          <h2>{{ currentTitle }}</h2>
        </div>

        <div class="topbar-actions">
          <span class="status-pill online">前端运行中</span>
          <span class="system-health" :class="systemHealthClass">
            <i></i>{{ systemHealthText }}
          </span>
          <span class="status-pill">MQTT预留</span>
          <span class="user-chip">{{ userStore.userInfo?.realName || '访客' }}</span>
          <el-button size="small" @click="logout">退出</el-button>
        </div>
      </header>

      <main class="layout-main">
        <slot />
      </main>
    </section>
  </div>
</template>
