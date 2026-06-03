<template>
  <view class="page">
    <view v-for="order in orders" :key="order.id" class="order-card" @click="goDetail(order.id)">
      <view class="head">
        <text class="no">📦 {{ order.order_no }}</text>
        <text class="status-pill" :class="statusClass(order.status)">{{ order.status_text }}</text>
      </view>
      <view class="body">
        <text class="label">实付金额</text>
        <view class="price price-md">
          <text class="price-symbol">¥</text>{{ order.total_amount }}
        </view>
      </view>
      <view class="foot">
        <text class="time">{{ formatTime(order.created_at) }}</text>
        <text class="link">查看详情 ›</text>
      </view>
    </view>
    <EmptyView v-if="!loading && !orders.length" emoji="📋" title="暂无订单" desc="下单后会显示在这里" />
    <view v-if="loading" class="tip">加载中...</view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { getOrders } from '../../api/index.js';
import { STATUS_MAP } from '../../utils/config.js';
import EmptyView from '../../components/EmptyView.vue';

const orders = ref([]);
const loading = ref(false);

function statusClass(s) {
  if (s === 3) return 'status-pill--done';
  if (s === 4) return 'status-pill--cancel';
  return '';
}

function formatTime(t) {
  if (!t) return '';
  const d = new Date(t);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/order/detail?id=${id}` });
}

async function load() {
  const user = uni.getStorageSync('userInfo') || {};
  loading.value = true;
  try {
    const data = await getOrders(user.openid || '');
    orders.value = data.list.map((o) => ({
      ...o,
      status_text: STATUS_MAP[o.status] || '',
    }));
  } finally {
    loading.value = false;
  }
}

onShow(load);
</script>

<style lang="scss" scoped>
.order-card {
  background: $bg-card;
  margin: 20rpx 24rpx;
  padding: 28rpx;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid $border;
}
.no {
  font-size: 24rpx;
  color: $text-secondary;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 16rpx;
}
.body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0 16rpx;
}
.label {
  font-size: 28rpx;
  color: $text-secondary;
}
.foot {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
}
.time {
  color: $text-placeholder;
}
.link {
  color: $primary;
  font-weight: 500;
}
.tip {
  text-align: center;
  padding: 80rpx;
  color: $text-secondary;
}
</style>
