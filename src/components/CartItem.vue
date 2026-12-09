<script setup>
import { useCartStore } from "../stores/cart";
import { formatPrice } from "../utils/format";

defineProps({
  item: {
    type: Object,
    required: true,
  },
});

// وضعیت سبد خرید برای تغییر تعداد یا حذف همین آیتم
const cart = useCartStore();
</script>

<template>
  <li
    class="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <span class="text-3xl">{{ item.emoji }}</span>

    <div class="min-w-0 flex-1">
      <p class="font-medium text-slate-800">{{ item.name }}</p>
      <p class="text-sm text-slate-500">
        {{ formatPrice(item.price) }} تومان
      </p>
    </div>

    <div class="flex items-center gap-2">
      <button
        class="h-8 w-8 rounded-lg bg-slate-200 text-lg font-bold text-slate-700 hover:bg-slate-300"
        @click="cart.decrement(item.id)"
      >
        −
      </button>
      <span class="w-6 text-center font-semibold">
        {{ formatPrice(item.qty) }}
      </span>
      <button
        class="h-8 w-8 rounded-lg bg-indigo-600 text-lg font-bold text-white hover:bg-indigo-700"
        @click="cart.add(item.id)"
      >
        +
      </button>
    </div>

    <button
      class="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
      @click="cart.remove(item.id)"
    >
      حذف
    </button>
  </li>
</template>
