<template>
  <view class="page">
    <view class="profile" :style="{ paddingTop: statusBarHeight + 12 + 'px' }">
      <view class="profile-bg" />
      <view class="profile-card" @click="editProfile">
        <view class="avatar-wrap">
          <image class="avatar" :src="user.avatar || '/static/avatar.png'" mode="aspectFill" />
        </view>
        <view class="info">
          <text class="nickname">{{ user.nickname || '点击设置昵称' }}</text>
          <text class="sub">{{ user.phone || '完善资料，享受更好服务' }}</text>
        </view>
        <text class="arrow-text">›</text>
      </view>
    </view>

    <view class="stats card">
      <view class="stat-item" @click="goOrders">
        <text class="stat-num">📦</text>
        <text class="stat-label">我的订单</text>
      </view>
      <view class="stat-divider" />
      <view class="stat-item" @click="goCart">
        <text class="stat-num">🛒</text>
        <text class="stat-label">购物车</text>
      </view>
      <view class="stat-divider" />
      <view class="stat-item" @click="goIndex">
        <text class="stat-num">🏠</text>
        <text class="stat-label">去逛逛</text>
      </view>
    </view>

    <view class="menu card">
      <view class="menu-item" @click="goOrders">
        <view class="menu-left">
          <IconBadge name="order" size="lg" />
          <view>
            <text class="menu-title">我的订单</text>
            <text class="menu-desc">查看全部订单状态</text>
          </view>
        </view>
        <text class="arrow-text">›</text>
      </view>
      <view class="menu-item" @click="goCart">
        <view class="menu-left">
          <IconBadge name="cart" size="lg" />
          <view>
            <text class="menu-title">购物车</text>
            <text class="menu-desc">查看已选商品</text>
          </view>
        </view>
        <text class="arrow-text">›</text>
      </view>
    </view>

    <view class="footer-tip">
      <text>臻选商城 · 品质好物 · 售后无忧</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import IconBadge from '../../components/IconBadge.vue';

const statusBarHeight = uni.getSystemInfoSync().statusBarHeight || 20;
const user = ref({});

function refresh() {
  user.value = uni.getStorageSync('userInfo') || {};
}

function editProfile() {
  uni.showModal({
    title: '设置昵称',
    editable: true,
    placeholderText: '请输入昵称',
    success: (res) => {
      if (res.confirm && res.content) {
        const u = { ...user.value, nickname: res.content };
        uni.setStorageSync('userInfo', u);
        user.value = u;
      }
    },
  });
}

function goOrders() {
  uni.navigateTo({ url: '/pages/order/list' });
}

function goCart() {
  uni.switchTab({ url: '/pages/cart/cart' });
}

function goIndex() {
  uni.switchTab({ url: '/pages/index/index' });
}

onShow(refresh);
</script>

<style lang="scss" scoped>
.profile {
  position: relative;
  padding: 0 24rpx 80rpx;
}
.profile-bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 320rpx;
  background: $gradient-brand;
  border-radius: 0 0 48rpx 48rpx;
}
.profile-card {
  position: relative;
  z-index: 1;
  margin-top: 24rpx;
  background: $bg-card;
  border-radius: $radius-lg;
  padding: 36rpx 28rpx;
  display: flex;
  align-items: center;
  box-shadow: $shadow-card;
}
.avatar-wrap {
  padding: 6rpx;
  background: $gradient-brand;
  border-radius: 50%;
}
.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid #fff;
  display: block;
}
.info {
  flex: 1;
  margin-left: 24rpx;
}
.nickname {
  font-size: 36rpx;
  font-weight: 700;
  color: $text-primary;
  display: block;
}
.sub {
  font-size: 26rpx;
  color: $text-secondary;
  margin-top: 10rpx;
  display: block;
}

.stats {
  margin-top: -40rpx !important;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  padding: 32rpx 16rpx !important;
}
.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}
.stat-num {
  font-size: 44rpx;
}
.stat-label {
  font-size: 24rpx;
  color: $text-secondary;
}
.stat-divider {
  width: 1rpx;
  height: 48rpx;
  background: $border;
}

.menu {
  padding: 8rpx 0 !important;
}
.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid $border;
}
.menu-item:last-child {
  border-bottom: none;
}
.menu-left {
  display: flex;
  align-items: center;
  gap: 20rpx;
}
.menu-title {
  font-size: 30rpx;
  font-weight: 600;
  color: $text-primary;
  display: block;
}
.menu-desc {
  font-size: 24rpx;
  color: $text-placeholder;
  margin-top: 6rpx;
  display: block;
}

.footer-tip {
  text-align: center;
  padding: 48rpx;
  font-size: 24rpx;
  color: $text-placeholder;
}
</style>
