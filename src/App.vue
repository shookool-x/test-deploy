<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useCartStore } from "./stores/cart";

// وضعیت سبد خرید برای نمایش badge تعداد کل محصولات در هدر
const cart = useCartStore();
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <header class="border-b border-slate-200 bg-white">
      <nav class="mx-auto flex max-w-5xl items-center gap-6 px-4 py-4">
        <RouterLink
          to="/"
          class="text-sm font-medium text-slate-600 hover:text-indigo-600"
        >
          فروشگاه
        </RouterLink>

        <RouterLink
          to="/cart"
          class="relative text-sm font-medium text-slate-600 hover:text-indigo-600"
        >
          سبد خرید
          <span
            v-if="cart.totalCount > 0"
            class="absolute -top-3 -right-4 rounded-full bg-indigo-600 px-1.5 py-0.5 text-xs font-bold text-white"
          >
            {{ cart.totalCount.toLocaleString("fa-IR") }}
          </span>
        </RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>
