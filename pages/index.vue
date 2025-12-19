<template>
  <div class="container mx-auto px-8 py-8">
    <div v-for="(categoryProducts, category) in productsByCategory" :key="category" class="mb-12">
      <h2 class="text-lg font-bold mb-6 border-b pb-2 border-gray-200">{{ category }}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ProductCard v-for="product in categoryProducts" :key="product.id" :product="product" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { getProductsByCategory } = useProducts()
const productsByCategory = getProductsByCategory()
</script>