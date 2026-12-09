<script setup>
import CartItem from "../components/CartItem.vue";
import { useCartStore } from "../stores/cart";
import { formatPrice } from "../utils/format";

// وضعیت سبد خرید برای نمایش آیتم‌ها و مجموع قیمت در این صفحه
const cart = useCartStore();
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-8">
    <h1 class="text-2xl font-bold text-slate-800">سبد خرید</h1>

    <div
      v-if="cart.cartItems.length === 0"
      class="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500"
    >
      سبد خرید شما خالی است.
    </div>

    <template v-else>
      <ul class="mt-6 space-y-3">
        <CartItem
          v-for="item in cart.cartItems"
          :key="item.id"
          :item="item"
        />
      </ul>

      <div
        class="mt-6 flex items-center justify-between rounded-xl bg-slate-800 px-5 py-4 text-white"
      >
        <span class="text-sm">مجموع</span>
        <span class="font-bold">{{ formatPrice(cart.totalPrice) }} تومان</span>
      </div>
    </template>
  </section>
</template>
