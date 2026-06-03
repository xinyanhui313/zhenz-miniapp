<template>
  <view class="page" v-if="order">
    <view class="hero">
      <text class="hero-emoji">✅</text>
      <text class="hero-status">{{ order.status_text }}</text>
      <text class="hero-tip">感谢您的信任与支持</text>
    </view>

    <view class="card">
      <view class="card-title">📍 收货信息</view>
      <view class="line"><text class="k">电话</text><text>{{ order.user_phone || '-' }}</text></view>
      <view class="line"><text class="k">地址</text><text>{{ order.address || '-' }}</text></view>
      <view v-if="order.remark" class="line"><text class="k">备注</text><text>{{ order.remark }}</text></view>
      <text class="order-no">订单号 {{ order.order_no }}</text>
    </view>

    <view class="card">
      <view class="card-title">🛍 商品清单</view>
      <view v-for="item in order.items" :key="item.id" class="goods-line">
        <image class="thumb" :src="item.product_image || '/static/placeholder.png'" mode="aspectFill" />
        <view class="g-meta">
          <text class="g-name">{{ item.product_name }}</text>
          <text class="g-sub">¥{{ item.price }} × {{ item.quantity }}</text>
        </view>
      </view>
    </view>

    <view class="card pay-card">
      <text>实付金额</text>
      <view class="price price-lg">
        <text class="price-symbol">¥</text>{{ order.total_amount }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getOrder } from '../../api/index.js';
import { STATUS_MAP } from '../../utils/config.js';

const order = ref(null);

onLoad(async (query) => {
  const data = await getOrder(query.id);
  order.value = { ...data, status_text: STATUS_MAP[data.status] };
});
</script>

<style lang="scss" scoped>
.hero {
  background: $gradient-brand;
  padding: 48rpx 32rpx 56rpx;
  color: #fff;
  text-align: center;
}
.hero-emoji {
  font-size: 64rpx;
  display: block;
}
.hero-status {
  font-size: 40rpx;
  font-weight: 700;
  margin-top: 16rpx;
  display: block;
}
.hero-tip {
  font-size: 26rpx;
  opacity: 0.9;
  margin-top: 8rpx;
  display: block;
}
.line {
  display: flex;
  padding: 12rpx 0;
  font-size: 28rpx;
  line-height: 1.5;
}
.k {
  color: $text-secondary;
  width: 80rpx;
  flex-shrink: 0;
}
.order-no {
  font-size: 24rpx;
  color: $text-placeholder;
  margin-top: 16rpx;
  display: block;
}
.goods-line {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid $border;
}
.goods-line:last-child {
  border-bottom: none;
}
.thumb {
  width: 128rpx;
  height: 128rpx;
  border-radius: $radius-md;
  background: $bg-muted;
}
.g-meta {
  flex: 1;
  margin-left: 20rpx;
}
.g-name {
  font-size: 28rpx;
  font-weight: 500;
  display: block;
}
.g-sub {
  font-size: 26rpx;
  color: $text-secondary;
  margin-top: 12rpx;
  display: block;
}
.pay-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 30rpx;
  font-weight: 600;
}
</style>
