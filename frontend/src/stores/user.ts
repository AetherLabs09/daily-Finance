import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userId = ref(localStorage.getItem('userId') || '')
  const username = ref(localStorage.getItem('username') || '')
  const email = ref(localStorage.getItem('email') || '')
  const isLoggedIn = ref(!!token.value)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
    isLoggedIn.value = true
  }

  const setUserInfo = (user: { userId: string; username: string; email: string }) => {
    userId.value = user.userId
    username.value = user.username
    email.value = user.email
    localStorage.setItem('userId', user.userId)
    localStorage.setItem('username', user.username)
    localStorage.setItem('email', user.email)
  }

  const logout = () => {
    token.value = ''
    userId.value = ''
    username.value = ''
    email.value = ''
    isLoggedIn.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    localStorage.removeItem('email')
  }

  return {
    token,
    userId,
    username,
    email,
    isLoggedIn,
    setToken,
    setUserInfo,
    logout
  }
})