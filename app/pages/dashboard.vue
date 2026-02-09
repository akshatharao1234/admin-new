<template>
  <div class="min-h-screen bg-[#020617] font-sans selection:bg-primary-500/30">
    <nav class="sticky top-0 z-[100] w-full border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl px-4 lg:px-10">
      <div class="flex h-18 items-center justify-between">
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-3 group cursor-pointer">
            <div class="h-10 w-10 flex items-center justify-center bg-primary-500/10 rounded-xl border border-primary-500/20 group-hover:border-primary-500/50 transition-all">
              <UIcon name="i-mynaui-letter-a-solid" class="w-7 h-7 text-primary-400"/>
            </div>
            <div class="flex flex-col">
              <h1 class="text-sm font-black tracking-[0.2em] text-white uppercase leading-none">Admin</h1>
              <span class="text-primary-400 text-xs font-black tracking-[0.1em] uppercase leading-none mt-1">Home page</span>
            </div>
          </div>
        </div>
             
        <div class="hidden md:flex flex-1"></div>

        <div class="hidden md:flex items-center gap-3">
          <ClientOnly>
            <UDropdownMenu :items="uploadItems" :content="{ align: 'end', sideOffset: 8 }">
              <UButton label="Upload" icon="i-lucide-plus" size="sm" class="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500 hover:cursor-pointer hover:opacity-90 text-white font-bold rounded-lg shadow-lg shadow-primary-900/20" />
            </UDropdownMenu>
            <div class="h-8 w-[1px] bg-white/5 mx-2"/>
            
            <div class="relative notification-container">
              <UButton 
                icon="i-lucide-bell" 
                variant="ghost" 
                color="neutral" 
                class="text-slate-400 hover:text-primary-400 transition-all rounded-xl hover:cursor-pointer"
                @click="isNotificationsOpen = !isNotificationsOpen"
              >
                <span v-if="notificationCount > 0" class="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500/90 text-[10px] text-white flex items-center justify-center">
                  {{ notificationCount > 9 ? '9+' : notificationCount }}
                </span>
              </UButton>
              
              <div 
                v-if="isNotificationsOpen" 
                class="absolute top-16 right-0 w-80 rounded-xl bg-[#0b1224] border border-white/10 shadow-xl z-[999] overflow-hidden animate-fade-in"
              >
                <div class="p-4 border-b border-white/10 flex items-center justify-between">
                  <h2 class="text-lg font-bold text-white">Notifications</h2>
                  <UButton 
                    icon="i-lucide-x" 
                    variant="ghost" 
                    color="neutral" 
                    size="xs"
                    class="hover:cursor-pointer"
                    @click="isNotificationsOpen = false"
                  />
                </div>
                <div class="p-6 min-h-[200px] flex flex-col items-center justify-center text-slate-400">
                  <UIcon name="i-lucide-bell-off" class="w-10 h-10 mb-3 text-slate-600" />
                  <p class="text-sm text-center">No new notifications</p>
                </div>
                <div class="p-2 border-t border-white/10">
                  <UButton 
                    label="View all" 
                    variant="ghost" 
                    color="primary" 
                    class="w-full justify-center hover:bg-white/5 hover:cursor-pointer"
                  />
                </div>
              </div>
            </div>
            
            <UDropdownMenu :items="profileItems" :content="{ align: 'end', sideOffset: 8 }">
              <div class="flex items-center gap-3 p-1 pr-3 hover:bg-white/5 rounded-full border border-white/5 transition-all cursor-pointer group">
                <UAvatar icon="i-iconamoon-profile-bold" size="sm" class="bg-primary-500/20 text-primary-400 ring-1 ring-primary-500/30" />
                <span class="text-sm font-bold text-slate-200 group-hover:text-white transition-colors tracking-tight">admin</span>
                <UIcon name="i-lucide-chevron-down" class="w-4 h-4 text-slate-500" />
              </div>
            </UDropdownMenu>
          </ClientOnly>
        </div>

        <div class="flex md:hidden items-center">
          <UButton 
            icon="i-lucide-menu" 
            variant="ghost" 
            color="neutral" 
            class="text-primary-400" 
            @click="isMobileMenuOpen = true" 
          />
        </div>
      </div>
    </nav>

    <USlideover v-model:open="isMobileMenuOpen" title="Menu" side="right">
      <template #body>
        <div class="flex flex-col h-full bg-[#020617] p-4 pt-6">
          <div class="flex-1 space-y-6 overflow-y-auto">
            <div class="space-y-2">
              <button @click="isUploadExpanded = !isUploadExpanded" class="w-full flex items-center justify-between p-3 rounded-xl bg-primary-600 text-white font-bold">
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-plus" class="w-5 h-5" />
                  <span>Upload Content</span>
                </div>
                <UIcon name="i-lucide-chevron-down" :class="{ 'rotate-180': isUploadExpanded }" class="transition-transform" />
              </button>
              <div v-if="isUploadExpanded" class="flex flex-col gap-1 pl-4 animate-fade-in">
                <button v-for="item in uploadItems[0]" :key="item.label" class="text-left text-sm text-slate-400 py-2 hover:text-white">{{ item.label }}</button>
              </div>
            </div>

            <div class="space-y-2">
              <button @click="isNotifExpanded = !isNotifExpanded" class="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800 text-white font-bold border border-white/5">
                <div class="flex items-center gap-3">
                  <UIcon name="i-lucide-bell" class="w-5 h-5" />
                  <span>Notifications</span>
                </div>
                <UIcon name="i-lucide-chevron-down" :class="{ 'rotate-180': isNotifExpanded }" class="transition-transform text-slate-400" />
              </button>
              <div v-if="isNotifExpanded" class="p-6 rounded-xl border border-white/5 bg-white/[0.02] text-center animate-fade-in">
                <p class="text-xs text-slate-500">No new notifications</p>
              </div>
            </div>
          </div>

          <div class="mt-auto border-t border-white/10 pt-6">
            <UButton label="Logout" icon="i-lucide-log-out" color="error" variant="soft" block size="lg" class="rounded-xl py-3 font-bold" @click="router.replace('/login')" />
          </div>
        </div>
      </template>
    </USlideover>

    <main class="p-8 lg:p-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        <div v-for="(items, category) in dashboardCategories" :key="category" class="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1224] transition-all hover:border-primary-500/40 hover:shadow-[0_0_20px_rgba(129,140,248,0.15)]">
          <div class="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary-500/30 via-primary-400/30 to-transparent"></div>
          <div class="p-4 border-b border-white/5 flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
              <UIcon :name="getCategoryIcon(category)" class="w-4 h-4 text-primary-400" />
            </div>
            <h2 class="text-sm font-bold text-white uppercase tracking-tight">{{ category }}</h2>
          </div>
          <div class="p-4">
            <div class="grid grid-cols-2 gap-2">
              <button v-for="(item, index) in items" :key="index" class="text-left p-2 rounded-lg text-[13px] font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all group-hover:bg-white/5 truncate">
                {{ item }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <UNotifications v-if="!isMobile" />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from '#app'
const router = useRouter()
const isNotificationsOpen = ref(false)
const isMobileMenuOpen = ref(false)
const isUploadExpanded = ref(false)
const isNotifExpanded = ref(false)
const notificationCount = ref(0)
const isMobile = ref(false)

const checkScreenSize = () => {
  if (typeof window !== 'undefined') {
    isMobile.value = window.innerWidth < 768
  }
}

onMounted(() => { 
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
  const handleClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (!target.closest('.notification-container')) {
      isNotificationsOpen.value = false
    }
  }
  document.addEventListener('click', handleClick)
  return () => {
    window.removeEventListener('resize', checkScreenSize)
    document.removeEventListener('click', handleClick)
  }
})

const getCategoryIcon = (category: string) => {
  const icons: Record<string, string> = {
    General: 'i-lucide-globe',
    Commons: 'i-lucide-settings',
    Student: 'i-lucide-users',
    Education: 'i-lucide-graduation-cap',
    Collector: 'i-lucide-credit-card',
    Manager: 'i-lucide-briefcase',
    Accounts: 'i-lucide-wallet',
    Users: 'i-lucide-user',
  }
  return icons[category] || 'i-lucide-box'
}

const dashboardCategories = {
  General: ['Branches', 'Courses', 'Subjects', 'Chapter', 'Topics', 'Sub Topics', 'Organization', 'Countries', 'States', 'District', 'City', 'Pin Codes'],
  Commons: ['ClassTimings', 'Mode Of Class', 'Rigid Timeslots', 'PUC Type', 'Attendance Type', 'Internal Numbers', 'Set days', 'Company Type', 'Course Type', 'Escalation Reasons', 'Servers', 'Special Courses'],
  Student: ['Students', 'Company', 'Specializations', 'Gender', 'Experience', 'Designation', 'Qualification', 'Fresher/Experience', 'Feedback', 'Internship Subjects', 'Recorded Classes'],
  Education: ['College Type', 'College', 'New College List', 'Highest Degree', 'Skills', 'Streams', 'University'],
  Collector: ['Bank', 'Wrong Status', 'Payment Type', 'Division', 'Commissionerate', 'Ranges', 'Reverse Charge', 'Type of Tax', 'Tax', 'Device Ids'],
  Manager: ['Batch Shifts', 'Cancel Reasons', 'Batch Types', 'Splits', 'Days', 'Batch Plan', 'Concession Reasons', 'Create Career Guidance Batchplan'],
  Accounts: ['Transaction Type', 'Fee Payments', 'Statement Reasons'],
  Users: ['Users', 'Roles', 'IPs'],
}

const uploadItems = [
  [
    { label: 'Chapter Topics', icon: 'i-lucide-book-open' },
    { label: 'City', icon: 'i-lucide-building-2' },
    { label: 'College', icon: 'i-lucide-graduation-cap' },
    { label: 'Course', icon: 'i-lucide-book-text' },
    { label: 'Degree', icon: 'i-lucide-graduation-cap' },
    { label: 'District', icon: 'i-lucide-map-pin' },
    { label: 'Pin Code', icon: 'i-material-symbols-light-pin-outline-rounded' },
    { label: 'State', icon: 'i-lucide-map' },
    { label: 'Stream', icon: 'i-lucide-layers' },
    { label: 'Special Courses', icon: 'i-lucide-star' },
    { label: 'Subject', icon: 'i-lucide-library' },
    { label: 'University', icon: 'i-lucide-school' },
    { label: 'Website Batches', icon: 'i-lucide-monitor' }
  ]
]

const profileItems = [[{ label: 'Logout', icon: 'i-lucide-log-out', color: 'error' as const,onSelect: () => router.replace('/login') }]]

definePageMeta({
  middleware: 'auth'
})
</script>

<style scoped>
@keyframes fadeIn {
  from { 
    opacity: 0; 
    transform: translateY(-10px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fadeIn 0.2s ease-out;
}
</style>