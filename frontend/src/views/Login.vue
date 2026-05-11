<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElInput, ElButton, ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  if (!email.value || !password.value) {
    ElMessage.error('请填写完整信息')
    return
  }
  
  try {
    const res = await authAPI.login({ email: email.value, password: password.value })
    const { userId, username, email: userEmail, token } = res.data
    
    userStore.setToken(token)
    userStore.setUserInfo({ userId: userId.toString(), username, email: userEmail })
    
    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('登录失败，请检查邮箱和密码')
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <h2>登录</h2>
      <div class="form-group">
        <ElInput 
          v-model="email" 
          placeholder="邮箱" 
          type="email"
        />
      </div>
      <div class="form-group">
        <ElInput 
          v-model="password" 
          placeholder="密码" 
          type="password"
        />
      </div>
      <ElButton type="primary" class="login-btn" @click="handleLogin">登录</ElButton>
      <div class="register-link">
        <span>还没有账号？</span>
        <a @click="router.push('/register')">立即注册</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
}

.login-card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
}

.login-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

.login-btn {
  width: 100%;
  margin-bottom: 1rem;
}

.register-link {
  text-align: center;
  color: #666;
}

.register-link a {
  color: #2d5a87;
  text-decoration: none;
  margin-left: 0.25rem;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>