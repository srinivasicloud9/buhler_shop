<template>
  <div class="container mx-auto px-8 py-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-xl font-semibold">Checkout</h1>
       <NuxtLink to="/" class="text-teal-600 hover:text-teal-800 font-medium">Continue Shopping</NuxtLink>
    </div>

    <div v-if="cartItems.length > 0" class="bg-white rounded-lg shadow overflow-hidden">
      <ul>
        <li v-for="(item, index) in cartItems" :key="index" class="border-b border-gray-200 last:border-b-0 p-6 flex flex-col sm:flex-row items-center gap-6">
           <img :src="item.imageUrl" :alt="item.name" class="w-24 h-24 object-cover rounded-md" />
           <div class="flex-1 text-center sm:text-left">
             <h3 class="text-lg font-semibold text-gray-800">{{ item.name }}</h3>
             <p class="text-gray-500 text-sm">{{ item.category }}</p>
           </div>
           <div class="flex flex-col items-end gap-2">
             <div class="text-xl font-bold text-teal-600">
               {{ formatPrice(item.price) }}
             </div>
             <button @click="removeFromCart(index)" class="text-red-500 hover:text-red-700 text-sm font-medium transition-colors">
               Remove
             </button>
           </div>
        </li>
      </ul>
      <div class="bg-gray-50 p-6 flex justify-between items-center">
          <span class="text-lg font-semibold text-gray-700">Total Items: {{ cartItems.length }}</span>
      </div>
    </div>

    <div v-else class="text-center py-20 bg-white rounded-lg shadow">
      <div class="text-gray-400 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h2 class="text-2xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
      <p class="text-gray-500 mb-6">Looks like you haven't added any items to your cart yet.</p>
      <NuxtLink to="/" class="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold">
          Start Shopping
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { cartItems, removeFromCart } = useCart()
</script>
