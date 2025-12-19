<template>
  <header class="flex justify-between items-center px-8 py-4 shadow-sm h-12 border-b border-[#009b91]">
    <div class="flex-1 flex items-center">
      <NuxtLink to="/">
        <img :src="logo" alt="Buhler Logo" width="150" height="30" />
      </NuxtLink>
    </div>

    <div class="flex-1 flex justify-center text-md">
      <span class="current-time">{{ currentTime }}</span>
    </div>

    <div class="flex-1 flex justify-end items-center">
      <NuxtLink to="/checkout" class="flex items-center gap-2 cursor-pointer text-md hover:text-teal-600 transition-colors">
        <CartIcon class="w-6 h-6" />
        <span>Cart</span>
        <span class="font-normal">({{ cartCount }})</span>
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const logo = useLogo()

const { cartCount } = useCart()

const currentTime = ref('')
let timer: ReturnType<typeof setInterval> | null = null

const updateTime = () => {
  const now = new Date()
  const month = now.toLocaleDateString('en-US', { month: 'short' })
  const day = now.getDate()
  const year = now.getFullYear().toString().slice(-2)
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })
  currentTime.value = `${month}/${day}/${year}, ${time}`
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
