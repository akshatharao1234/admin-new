<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
const router = useRouter()

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
    .regex(/[a-z]/, { message: 'Password must contain at least one lowercase letter' })
    .regex(/[0-9]/, { message: 'Password must contain at least one number' })
    .regex(/[^A-Za-z0-9]/, { message: 'Password must contain at least one special character' })
})
type Schema = z.output<typeof schema>

const auth = useAuthStore()
const state = reactive({
  email: '',
  password: ''
})

const showPassword = ref(false)
const toast = useToast() 
const isLoading = ref(false)

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    isLoading.value = true
    
    const VALID_EMAIL = 'admin@qspiders.com'
    const VALID_PASSWORD = 'Admin@123'

    if (event.data.email !== VALID_EMAIL || event.data.password !== VALID_PASSWORD) {

      throw new Error('Invalid Credentials')
    }
    
    await auth.login(event.data)
    
    toast.add({
      title: 'Login Successful',
      description: 'Welcome to Home Page!',
      icon: 'i-lucide-check-circle',
      color:'success'
    })
    
    router.replace('/dashboard')
    
  } catch (error) {
    toast.add({
      title: 'Login Failed',
      description: 'Please check your credentials.',
      icon: 'i-lucide-x-circle',
      color: 'error'
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617] font-sans py-8 px-4">
    
    <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 blur-[120px]" />
    <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary-900/20 blur-[120px]" />

    <UContainer class="relative z-10 w-full max-w-6xl">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        <div class="flex flex-col items-center lg:items-start space-y-4 lg:space-y-6 text-center lg:text-left">
          
          <div class="hidden lg:inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 w-fit">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span class="text-xs font-bold uppercase tracking-wider text-primary-200">ADMIN PORTAL</span>
          </div>
          
          <h1 class="text-2xl md:text-5xl xl:text-6xl font-black tracking-tight text-white leading-tight">
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-200 via-primary-300 to-primary-400">
              QSpiders JSpiders PySpiders
            </span>
          </h1>

          <div class="lg:hidden inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 w-fit">
            <span class="text-xs font-bold uppercase tracking-wider text-primary-200">ADMIN LOGIN</span>
          </div>
          
          <p class="hidden lg:block text-sm text-white font-semibold leading-relaxed max-w-md uppercase tracking-[0.1em] opacity-80">
            the world's largest network of software training institutes
          </p>
        </div>

        <div class="flex justify-center lg:justify-end">
          <UCard class="w-full max-w-md border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl ring-1 ring-white/10 rounded-2xl">
            <template #header>
              <div class="space-y-1">
                <h3 class="text-xl text-center font-bold text-white tracking-[0.1em]">WELCOME BACK</h3>
                <p class="text-sm text-slate-300 text-center tracking-[0.1em]">Please enter your details to Login.</p>
              </div>
            </template>

            <UForm :schema="schema" :state="state" class="space-y-6" @submit="onSubmit">
              <UFormField label="Official Email" name="email" class="text-slate-300">
                <UInput 
                  v-model="state.email" 
                  placeholder="Enter Email" 
                  icon="i-lucide-mail" 
                  size="xl"
                  variant="none"
                  class="w-full text-white"
                  :ui="{ 
                    base: 'bg-white/5 border border-white/10 rounded-lg transition-all focus:ring-0 focus:border-primary-500',
                    trailing: 'pr-1'
                  }"
                />
              </UFormField>

              <UFormField label="Password" name="password" class="text-slate-300">
                <UInput 
                  v-model="state.password" 
                  :type="showPassword ? 'text' : 'password'" 
                  placeholder="Enter Password" 
                  icon="i-lucide-lock" 
                  size="xl"
                  variant="none"
                  class="w-full text-white"
                  :ui="{ 
                    base: 'bg-white/5 border border-white/10 rounded-lg transition-all focus:ring-0 focus:border-primary-500',
                    trailing: 'pr-1'
                  }"
                >
                  <template #trailing>
                    <UButton
                      color="neutral"
                      variant="link"
                      :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                      class="text-slate-400 hover:text-white"
                      @click="showPassword = !showPassword"
                    />
                  </template>
                </UInput>
              </UFormField>

              <UButton 
                type="submit" 
                block 
                size="xl" 
                class="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500 hover:opacity-90 text-white font-bold transition-all shadow-lg shadow-primary-600/20 active:scale-95"
                :loading="isLoading"
              >
                LOGIN
              </UButton>
            </UForm>

            <template #footer>
              <p class="text-center text-sm text-slate-400">
                &copy;2026 QSpiders
              </p>
            </template>
          </UCard>
        </div>
      </div>
    </UContainer>
  </div>
</template>