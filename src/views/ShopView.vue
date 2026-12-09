<script setup>
import ProductCard from "../components/ProductCard.vue";
import { products } from "../data/products";

// لیست محصولات فروشگاه که کارت هر کدام با کامپوننت ProductCard رندر می‌شود
const productList = products;
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-8">
    <h1 class="text-2xl font-bold text-slate-800">فروشگاه</h1>

    <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ProductCard
        v-for="product in productList"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>
