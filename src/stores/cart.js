import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { products } from "../data/products";

export const useCartStore = defineStore("cart", () => {
  // نگه‌دارنده تعداد هر محصول در سبد: { [productId]: quantity }
  const items = ref({});

  // تعداد یک محصول مشخص بر اساس id (اگر در سبد نباشد صفر برمی‌گرداند)
  const quantityOf = (id) => items.value[id] ?? 0;

  // تعداد کل محصولات داخل سبد که برای badge هدر استفاده می‌شود
  const totalCount = computed(() =>
    Object.values(items.value).reduce((sum, qty) => sum + qty, 0),
  );

  // لیست محصولات موجود در سبد به همراه تعدادشان، برای نمایش در صفحه سبد خرید
  const cartItems = computed(() =>
    products
      .filter((product) => items.value[product.id])
      .map((product) => ({ ...product, qty: items.value[product.id] })),
  );

  // جمع قیمت نهایی همه محصولات سبد (قیمت × تعداد)
  const totalPrice = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0),
  );

  // یک عدد به تعداد محصول اضافه می‌کند (از صفر هم قابل شروع است)
  function add(id) {
    items.value[id] = (items.value[id] ?? 0) + 1;
  }

  // یک عدد از تعداد کم می‌کند و اگر به صفر برسد محصول را از سبد حذف می‌کند
  function decrement(id) {
    const qty = items.value[id] ?? 0;

    if (qty <= 1) {
      delete items.value[id];
    } else {
      items.value[id] = qty - 1;
    }
  }

  // حذف کامل یک محصول از سبد خرید
  function remove(id) {
    delete items.value[id];
  }

  return {
    items,
    quantityOf,
    totalCount,
    cartItems,
    totalPrice,
    add,
    decrement,
    remove,
  };
});
