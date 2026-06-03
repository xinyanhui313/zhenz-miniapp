<template>
  <view class="page">
    <view v-if="list.length" class="list">
      <view v-for="item in list" :key="item.product_id" class="cart-card">
        <checkbox :checked="item.checked" @click="toggle(item)" color="#FF4757" />
        <image class="thumb" :src="item.image || '/static/placeholder.png'" mode="aspectFill" />
        <view class="meta">
          <text class="name">{{ item.name }}</text>
          <view class="row">
            <view class="price price-md">
              <text class="price-symbol">¥</text>{{ item.price }}
            </view>
            <view class="stepper">
              <view class="step-btn" @click="changeQty(item, -1)">−</view>
              <text class="step-num">{{ item.quantity }}</text>
              <view class="step-btn" @click="changeQty(item, 1)">+</view>
            </view>
          </view>
        </view>
        <view class="del" @click="remove(item.product_id)">删除</view>
      </view>
    </view>

    <EmptyView v-else emoji="🛒" title="购物车空空如也" desc="去首页挑几件心仪好物吧">
      <button class="btn-primary go-btn" @click="goIndex">去逛逛</button>
    </EmptyView>

    <view v-if="list.length" class="checkout-bar safe-bottom">
      <checkbox :checked="allChecked" @click="toggleAll" color="#FF4757">
        <text class="check-txt">全选</text>
      </checkbox>
      <view class="sum">
        <text class="sum-label">合计</text>
        <view class="price price-md">
          <text class="price-symbol">¥</text>{{ totalPrice }}
        </view>
      </view>
      <button class="pay-btn btn-primary" :disabled="checkedCount === 0" @click="checkout">
        结算({{ checkedCount }})
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getCart, updateCartItem, removeFromCart } from '../../utils/cart.js';
import EmptyView from '../../components/EmptyView.vue';

const list = ref([]);
const checkedList = computed(() => list.value.filter((i) => i.checked));
const checkedCount = computed(() => checkedList.value.reduce((s, i) => s + i.quantity, 0));
const totalPrice = computed(() =>
  checkedList.value.reduce((s, i) => s + Number(i.price) * i.quantity, 0).toFixed(2)
);
const allChecked = computed(() => list.value.length > 0 && list.value.every((i) => i.checked));

function refresh() {
  list.value = getCart();
}

function toggle(item) {
  updateCartItem(item.product_id, { checked: !item.checked });
  refresh();
}

function toggleAll() {
  const val = !allChecked.value;
  list.value.forEach((i) => updateCartItem(i.product_id, { checked: val }));
  refresh();
}

function changeQty(item, delta) {
  const q = item.quantity + delta;
  if (q < 1) return;
  updateCartItem(item.product_id, { quantity: q });
  refresh();
}

function remove(id) {
  removeFromCart(id);
  refresh();
}

function checkout() {
  if (!checkedCount.value) return;
  uni.navigateTo({ url: '/pages/order/confirm?from=cart' });
}

function goIndex() {
  uni.switchTab({ url: '/pages/index/index' });
}

onShow(refresh);
</script>

<style lang="scss" scoped>
.list {
  padding: 20rpx 20rpx 200rpx;
}
.cart-card {
  display: flex;
  align-items: center;
  background: $bg-card;
  padding: 28rpx 24rpx;
  margin-bottom: 20rpx;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}
.thumb {
  width: 176rpx;
  height: 176rpx;
  border-radius: $radius-md;
  margin: 0 20rpx;
  background: $bg-muted;
  flex-shrink: 0;
}
.meta {
  flex: 1;
  min-width: 0;
}
.name {
  font-size: 28rpx;
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20rpx;
}
.stepper {
  display: flex;
  align-items: center;
  background: $bg-muted;
  border-radius: $radius-full;
}
.step-btn {
  width: 52rpx;
  height: 52rpx;
  line-height: 48rpx;
  text-align: center;
  font-size: 30rpx;
}
.step-num {
  min-width: 44rpx;
  text-align: center;
  font-size: 26rpx;
  font-weight: 600;
}
.del {
  font-size: 24rpx;
  color: $text-placeholder;
  padding: 16rpx 8rpx;
}
.checkout-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: $bg-card;
  display: flex;
  align-items: center;
  padding: 20rpx 24rpx;
  box-shadow: 0 -8rpx 32rpx rgba(0, 0, 0, 0.08);
}
.check-txt {
  font-size: 26rpx;
  margin-left: 6rpx;
}
.sum {
  flex: 1;
  text-align: right;
  margin-right: 20rpx;
}
.sum-label {
  font-size: 24rpx;
  color: $text-secondary;
  margin-right: 8rpx;
}
.pay-btn {
  padding: 0 36rpx;
  height: 80rpx;
  line-height: 80rpx;
  margin: 0;
  font-size: 28rpx;
}
.go-btn {
  margin-top: 40rpx;
  width: 300rpx;
  height: 88rpx;
  line-height: 88rpx;
}
</style>
