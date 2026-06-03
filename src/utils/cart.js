const CART_KEY = 'cart_list';

export function getCart() {
  return uni.getStorageSync(CART_KEY) || [];
}

export function saveCart(list) {
  uni.setStorageSync(CART_KEY, list);
  const count = list.reduce((s, i) => s + i.quantity, 0);
  if (count > 0) {
    uni.setTabBarBadge({ index: 2, text: String(count > 99 ? '99+' : count) }).catch(() => {});
  } else {
    uni.removeTabBarBadge({ index: 2 });
  }
}

export function addToCart(product, quantity = 1) {
  const list = getCart();
  const idx = list.findIndex((i) => i.product_id === product.id);
  if (idx >= 0) {
    list[idx].quantity += quantity;
  } else {
    list.push({
      product_id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      stock: product.stock,
      quantity,
      checked: true,
    });
  }
  saveCart(list);
}

export function updateCartItem(productId, data) {
  const list = getCart();
  const idx = list.findIndex((i) => i.product_id === productId);
  if (idx >= 0) {
    Object.assign(list[idx], data);
    if (list[idx].quantity <= 0) list.splice(idx, 1);
  }
  saveCart(list);
}

export function removeFromCart(productId) {
  const list = getCart().filter((i) => i.product_id !== productId);
  saveCart(list);
}

export function clearChecked() {
  const list = getCart().filter((i) => !i.checked);
  saveCart(list);
}
