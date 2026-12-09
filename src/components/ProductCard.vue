<script setup>
import { useCartStore } from "../stores/cart";
import { formatPrice } from "../utils/format";

defineProps({
  product: {
    type: Object,
    required: true,
  },
});

// وضعیت سبد خرید برای نمایش تعداد و تغییر آن روی همین کارت
const cart = useCartStore();
</script>

<template>
  <div
    class="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm"
  >
    <div class="text-5xl">{{ product.emoji }}</div>
    <h2 class="mt-3 font-medium text-slate-800">{{ product.name }}</h2>
    <p class="mt-1 text-sm text-slate-500">
      {{ formatPrice(product.price) }} تومان
    </p>

    <div class="mt-4">
      <button
        v-if="cart.quantityOf(product.id) === 0"
        class="w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-700"
        @click="cart.add(product.id)"
      >
        افزودن به سبد خرید
      </button>

      <div v-else class="flex items-center justify-center gap-3">
        <button
          class="h-9 w-9 rounded-lg bg-slate-200 text-lg font-bold text-slate-700 hover:bg-slate-300"
          @click="cart.decrement(product.id)"
        >
          −
        </button>
        <span class="w-6 text-center font-semibold text-slate-800">
          {{ formatPrice(cart.quantityOf(product.id)) }}
        </span>
        <button
          class="h-9 w-9 rounded-lg bg-indigo-600 text-lg font-bold text-white hover:bg-indigo-700"
          @click="cart.add(product.id)"
        >
          +
        </button>
      </div>
    </div>
  </div>
</template>
