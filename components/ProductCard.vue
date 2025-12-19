<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <div class="relative h-48 overflow-hidden group">
        <NuxtLink :to="`/products/${product.id}`">
            <img :src="product.imageUrl" :alt="product.name" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" />
        </NuxtLink>
    </div>
    <div class="p-4">
      <NuxtLink :to="`/products/${product.id}`" class="block">
          <h3 class="text-sm font-semibold mb-1">{{ product.name }}</h3>
      </NuxtLink>
      <div class="flex justify-between items-center mt-4">
        <span class="text-sm font-semibold text-teal-600">{{ formatPrice(product.price) }}</span>
        <button @click.prevent="addToCart(product)" class="p-2 bg-gray-100 rounded-full hover:bg-teal-50 text-teal-600 transition-colors" aria-label="Add to cart">
           <CartIcon customClass="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useProducts'
const { addToCart } = useCart()

defineProps<{
  product: Product
}>()
</script>
