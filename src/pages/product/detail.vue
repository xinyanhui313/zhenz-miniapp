<template>
  <view class="page" v-if="product">
    <swiper
      class="gallery"
      indicator-dots
      indicator-color="rgba(255,255,255,.35)"
      indicator-active-color="#fff"
      circular
    >
      <swiper-item>
        <image class="gallery-img" :src="product.image || '/static/placeholder.png'" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <view class="panel">
      <view class="price-block">
        <view class="price price-lg">
          <text class="price-symbol">¥</text>{{ product.price }}
        </view>
        <text class="sold">已售 {{ product.sales }}</text>
      </view>
      <text class="title">{{ product.name }}</text>
      <view class="tags">
        <view class="tag tag--hot">🔥 人气好物</view>
        <view class="tag">🛡 品质保障</view>
        <view class="tag">📦 库存 {{ product.stock }}</view>
      </view>
      <view class="desc-box">
        <text class="desc-title">商品介绍</text>
        <text class="desc">{{ product.description || '暂无详细介绍，欢迎下单体验。' }}</text>
      </view>
    </view>

    <view class="bar safe-bottom">
      <view class="bar-cart" @click="goCart">
        <text class="bar-emoji">🛒</text>
        <text>购物车</text>
      </view>
      <view class="stepper">
        <view class="step-btn" @click="changeQty(-1)">−</view>
        <text class="step-num">{{ quantity }}</text>
        <view class="step-btn" @click="changeQty(1)">+</view>
      </view>
      <button class="btn-add" @click="addCart">加入购物车</button>
      <button class="btn-buy" @click="buyNow">立即购买</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getProduct } from '../../api/index.js';
import { addToCart } from '../../utils/cart.js';

const product = ref(null);
const quantity = ref(1);

function changeQty(delta) {
  const next = quantity.value + delta;
  if (next >= 1 && next <= (product.value?.stock || 99)) quantity.value = next;
}

function addCart() {
  addToCart(product.value, quantity.value);
  uni.showToast({ title: '已加入购物车', icon: 'success' });
}

function buyNow() {
  addToCart(product.value, quantity.value);
  uni.navigateTo({ url: '/pages/order/confirm?from=buy' });
}

function goCart() {
  uni.switchTab({ url: '/pages/cart/cart' });
}

onLoad(async (query) => {
  product.value = await getProduct(query.id);
});
</script>

<style lang="scss" scoped>
.gallery {
  height: 750rpx;
  background: $bg-muted;
}
.gallery-img {
  width: 100%;
  height: 100%;
}
.panel {
  margin-top: -36rpx;
  position: relative;
  z-index: 2;
  background: $bg-card;
  border-radius: 36rpx 36rpx 0 0;
  padding: 36rpx 32rpx 48rpx;
  box-shadow: 0 -8rpx 32rpx rgba(0, 0, 0, 0.04);
}
.price-block {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16rpx;
}
.sold {
  font-size: 24rpx;
  color: $text-secondary;
}
.title {
  font-size: 36rpx;
  font-weight: 700;
  line-height: 1.4;
  color: $text-primary;
  display: block;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin: 24rpx 0;
}
.desc-box {
  background: $bg-page;
  border-radius: $radius-md;
  padding: 24rpx;
}
.desc-title {
  font-size: 28rpx;
  font-weight: 600;
  color: $text-primary;
  display: block;
  margin-bottom: 12rpx;
}
.desc {
  font-size: 26rpx;
  color: $text-secondary;
  line-height: 1.75;
}

.bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: $bg-card;
  display: flex;
  align-items: center;
  padding: 16rpx 20rpx;
  gap: 12rpx;
  box-shadow: 0 -4rpx 24rpx rgba(0, 0, 0, 0.06);
}
.bar-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 20rpx;
  color: $text-secondary;
  padding: 0 8rpx;
}
.bar-emoji {
  font-size: 40rpx;
}
.stepper {
  display: flex;
  align-items: center;
  background: $bg-muted;
  border-radius: $radius-full;
  padding: 4rpx;
}
.step-btn {
  width: 56rpx;
  height: 56rpx;
  line-height: 52rpx;
  text-align: center;
  font-size: 32rpx;
  color: $text-primary;
}
.step-num {
  min-width: 48rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 600;
}
.btn-add {
  padding: 0 28rpx;
  height: 76rpx;
  line-height: 76rpx;
  background: $accent-soft;
  color: $primary-dark;
  border: none;
  border-radius: $radius-full;
  font-size: 26rpx;
  font-weight: 600;
}
.btn-buy {
  flex: 1;
  height: 76rpx;
  line-height: 76rpx;
  background: $gradient-brand;
  color: #fff;
  border: none;
  border-radius: $radius-full;
  font-size: 28rpx;
  font-weight: 700;
  box-shadow: $shadow-float;
}
.page {
  padding-bottom: 180rpx;
}
</style>
