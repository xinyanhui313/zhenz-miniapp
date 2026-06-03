<template>
  <view class="page">
    <view class="card">
      <view class="card-title">📍 收货地址</view>
      <view class="input-cell">
        <IconBadge name="phone" size="md" />
        <input v-model="form.phone" placeholder="联系电话" type="number" placeholder-class="ph" />
      </view>
      <view class="input-cell">
        <IconBadge name="location" size="md" />
        <textarea v-model="form.address" placeholder="详细收货地址" placeholder-class="ph" />
      </view>
      <view class="input-cell">
        <input v-model="form.remark" placeholder="订单备注（选填）" placeholder-class="ph" />
      </view>
    </view>

    <view class="card">
      <view class="card-title">🛍 商品信息</view>
      <view v-for="item in orderItems" :key="item.product_id" class="goods-line">
        <image class="thumb" :src="item.image || '/static/placeholder.png'" mode="aspectFill" />
        <view class="g-meta">
          <text class="g-name">{{ item.name }}</text>
          <text class="g-sub">¥{{ item.price }} × {{ item.quantity }}</text>
        </view>
      </view>
    </view>

    <view class="bar safe-bottom">
      <view class="pay">
        <text class="pay-label">应付</text>
        <view class="price price-md">
          <text class="price-symbol">¥</text>{{ total }}
        </view>
      </view>
      <button class="submit btn-primary" :loading="submitting" @click="submit">提交订单</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getCart, clearChecked } from '../../utils/cart.js';
import { createOrder } from '../../api/index.js';
import IconBadge from '../../components/IconBadge.vue';

const orderItems = ref([]);
const submitting = ref(false);
const form = ref({ phone: '', address: '', remark: '' });

const total = computed(() =>
  orderItems.value.reduce((s, i) => s + Number(i.price) * i.quantity, 0).toFixed(2)
);

async function submit() {
  if (!form.value.phone || !form.value.address) {
    uni.showToast({ title: '请填写电话和地址', icon: 'none' });
    return;
  }
  const user = uni.getStorageSync('userInfo') || {};
  submitting.value = true;
  try {
    const order = await createOrder({
      user_openid: user.openid || '',
      user_nickname: user.nickname || '微信用户',
      user_phone: form.value.phone,
      address: form.value.address,
      remark: form.value.remark,
      items: orderItems.value.map((i) => ({
        product_id: i.product_id,
        quantity: i.quantity,
      })),
    });
    const u = { ...user, phone: form.value.phone, address: form.value.address };
    uni.setStorageSync('userInfo', u);
    clearChecked();
    uni.redirectTo({ url: `/pages/order/detail?id=${order.id}` });
  } finally {
    submitting.value = false;
  }
}

onLoad(() => {
  const user = uni.getStorageSync('userInfo') || {};
  form.value.phone = user.phone || '';
  form.value.address = user.address || '';
  orderItems.value = getCart().filter((i) => i.checked);
  if (!orderItems.value.length) {
    uni.showToast({ title: '请选择商品', icon: 'none' });
    setTimeout(() => uni.navigateBack(), 1500);
  }
});
</script>

<style lang="scss" scoped>
.goods-line {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid $border;
}
.goods-line:last-child {
  border-bottom: none;
}
.thumb {
  width: 120rpx;
  height: 120rpx;
  border-radius: $radius-md;
  background: $bg-muted;
}
.g-meta {
  margin-left: 20rpx;
}
.g-name {
  font-size: 28rpx;
  display: block;
}
.g-sub {
  color: $text-secondary;
  font-size: 24rpx;
  margin-top: 8rpx;
  display: block;
}
.bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: $bg-card;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  box-shadow: 0 -8rpx 32rpx rgba(0, 0, 0, 0.08);
}
.pay-label {
  font-size: 24rpx;
  color: $text-secondary;
  margin-right: 8rpx;
}
.submit {
  padding: 0 56rpx;
  height: 84rpx;
  line-height: 84rpx;
  margin: 0;
}
.page {
  padding-bottom: 180rpx;
}
</style>
