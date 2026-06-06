<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus/es/components/message/index.mjs'
import { useUserStore } from '../stores/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const loading = ref(false)

const form = reactive({
  username: 'admin',
  password: '123456',
})

const features = ['账号登录', '数据看板', 'AI农技', '课程中心']

async function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning('请输入账号和密码')
    return
  }

  loading.value = true
  try {
    await userStore.login(form)
    ElMessage.success('登录成功')
    router.push(route.query.redirect || '/home')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-visual">
      <p class="section-kicker">SMART AGRICULTURE</p>
      <h1>智慧农业AI科普助学平台</h1>
      <p>连接校园劳动教育、AI农业科普、智慧农场监测与乡村助农实践。</p>
      <div class="login-stats">
        <span>AI问答</span>
        <span>农场监测</span>
        <span>科普课程</span>
      </div>
      <div class="login-feature-strip">
        <b v-for="feature in features" :key="feature">{{ feature }}</b>
      </div>
    </section>

    <section class="login-card">
      <h2>账号密码登录</h2>
      <p>演示账号：admin / 123456。接入 Spring Boot 后将走真实数据库校验。</p>
      <el-form label-position="top" @submit.prevent>
        <el-form-item label="账号">
          <el-input v-model="form.username" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <el-button type="primary" class="login-button" :loading="loading" @click="handleLogin">
          登录进入平台
        </el-button>
      </el-form>
    </section>
  </main>
</template>
