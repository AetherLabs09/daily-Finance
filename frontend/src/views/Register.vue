<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElInput, ElButton, ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const handleRegister = async () => {
  if (!username.value || !email.value || !password.value) {
    ElMessage.error('请填写完整信息')
    return
  }
  
  if (password.value !== confirmPassword.value) {
    ElMessage.error('两次输入的密码不一致')
    return
  }
  
  if (password.value.length < 6) {
    ElMessage.error('密码长度至少6位')
    return
  }
  
  try {
    const res = await authAPI.register({ 
      username: username.value, 
      email: email.value, 
      password: password.value 
    })
    const { userId, username: userUsername, email: userEmail, token } = res.data
    
    userStore.setToken(token)
    userStore.setUserInfo({ userId: userId.toString(), username: userUsername, email: userEmail })
    
    ElMessage.success('注册成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('注册失败，邮箱可能已被注册')
  }
}
</script>

<template>
  <div class="register-container">
    <div class="register-card">
      <h2>注册</h2>
      <div class="form-group">
        <ElInput 
          v-model="username" 
          placeholder="用户名" 
        />
      </div>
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
      <div class="form-group">
        <ElInput 
          v-model="confirmPassword" 
          placeholder="确认密码" 
          type="password"
        />
      </div>
      <ElButton type="primary" class="register-btn" @click="handleRegister">注册</ElButton>
      <div class="login-link">
        <span>已有账号？</span>
        <a @click="router.push('/login')">立即登录</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
}

.register-card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
}

.register-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

.register-btn {
  width: 100%;
  margin-bottom: 1rem;
}

.login-link {
  text-align: center;
  color: #666;
}

.login-link a {
  color: #2d5a87;
  text-decoration: none;
  margin-left: 0.25rem;
}

.login-link a:hover {
  text-decoration: underline;
}
</style>