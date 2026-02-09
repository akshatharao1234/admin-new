import { defineStore } from 'pinia'
import { ref } from 'vue' 

export const useAuthStore = defineStore('auth', () => {
  const user = ref<any>(null)
  const loading = ref(false)

  async function login(payload: any) {
    loading.value = true
    try {
      user.value = { email: payload.email } 
      if (import.meta.client) {
        localStorage.setItem('user', JSON.stringify(user.value))
      }
    } finally {
      loading.value = false
    }
  }
  function logout() {
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem('user')
    }
  }

  return { user, loading, login, logout }
})