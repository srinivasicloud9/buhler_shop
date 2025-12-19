<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-4">
      <NuxtLink to="/" class="inline-flex items-center text-teal-600 hover:text-teal-800 font-medium transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Back to Products
      </NuxtLink>
    </div>
    
    <div v-if="product" class="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
      <div class="md:w-1/2">
        <img :src="product.imageUrl" :alt="product.name" class="w-full h-96 object-cover" />
      </div>
      <div class="md:w-1/2 p-8 flex flex-col justify-center">
        <div class="mb-4">
             <span class="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-teal-800 uppercase bg-teal-100 rounded-full">{{ product.category }}</span>
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ product.name }}</h1>
        <p class="text-gray-600 mb-6 leading-relaxed">{{ product.description }}</p>
        
        <div class="flex items-center justify-between mt-auto">
            <span class="text-3xl font-bold text-teal-600">{{ formatPrice(product.price) }}</span>
            <button @click="addToCart(product)" class="flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold shadow-md active:transform active:scale-95">
                <CartIcon customClass="w-5 h-5" />
                <span>Add to Cart</span>
            </button>
        </div>
      </div>
    </div>
    
    <div v-else class="text-center py-20">
        <h2 class="text-2xl font-semibold text-gray-700">Product not found</h2>
        <NuxtLink to="/" class="mt-4 inline-block text-teal-600 hover:underline">Return to Home</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getProductById } = useProducts()
const { addToCart } = useCart()

const productId = route.params.id as string
const product = getProductById(productId)
</script>
