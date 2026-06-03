<template>
  <view class="page layout">
    <scroll-view scroll-y class="side" :show-scrollbar="false">
      <view
        v-for="cat in categories"
        :key="cat.id"
        class="side-item"
        :class="{ on: activeId === cat.id }"
        @click="switchCat(cat.id)"
      >
        <view v-if="activeId === cat.id" class="side-emoji">
          <text>{{ getCategoryMeta(cat.id).emoji }}</text>
        </view>
        <text class="side-name">{{ cat.name }}</text>
      </view>
    </scroll-view>
    <scroll-view scroll-y class="main" :show-scrollbar="false">
      <view v-for="item in products" :key="item.id" class="goods-row" @click="goDetail(item.id)">
        <image class="thumb" :src="item.image || '/static/placeholder.png'" mode="aspectFill" />
        <view class="meta">
          <text class="name">{{ item.name }}</text>
          <text class="desc">{{ item.description || '品质甄选 · 放心购' }}</text>
          <view class="price price-md">
            <text class="price-symbol">¥</text>{{ item.price }}
          </view>
        </view>
        <text class="arrow-text">›</text>
      </view>
      <EmptyView
        v-if="!products.length"
        emoji="📂"
        title="该分类暂无商品"
        desc="看看其他分类吧"
      />
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getCategories, getProducts } from '../../api/index.js';
import { getCategoryMeta } from '../../utils/categoryIcon.js';
import EmptyView from '../../components/EmptyView.vue';

const categories = ref([]);
const products = ref([]);
const activeId = ref(null);

function switchCat(id) {
  activeId.value = id;
  loadProducts();
}

async function loadProducts() {
  if (!activeId.value) return;
  const data = await getProducts({ category_id: activeId.value, page: 1, pageSize: 50 });
  products.value = data.list;
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` });
}

onMounted(async () => {
  categories.value = await getCategories();
  if (categories.value.length) {
    activeId.value = categories.value[0].id;
    await loadProducts();
  }
});
</script>

<style lang="scss" scoped>
.layout {
  display: flex;
  height: calc(100vh - var(--window-top, 0px));
}
.side {
  width: 188rpx;
  background: $bg-card;
  height: 100%;
  box-shadow: 4rpx 0 16rpx rgba(0, 0, 0, 0.03);
}
.side-item {
  position: relative;
  padding: 36rpx 12rpx;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}
.side-name {
  font-size: 26rpx;
  color: $text-secondary;
}
.side-item.on {
  background: $bg-warm;
}
.side-item.on .side-name {
  color: $primary;
  font-weight: 600;
}
.side-item.on::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8rpx;
  height: 56rpx;
  background: $gradient-brand;
  border-radius: 0 8rpx 8rpx 0;
}
.side-emoji {
  font-size: 36rpx;
}
.main {
  flex: 1;
  height: 100%;
  padding: 20rpx;
}
.goods-row {
  display: flex;
  align-items: center;
  background: $bg-card;
  padding: 24rpx;
  margin-bottom: 20rpx;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}
.thumb {
  width: 168rpx;
  height: 168rpx;
  border-radius: $radius-md;
  background: $bg-muted;
  flex-shrink: 0;
}
.meta {
  flex: 1;
  margin: 0 20rpx;
  min-width: 0;
}
.name {
  font-size: 30rpx;
  font-weight: 600;
  color: $text-primary;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.desc {
  font-size: 24rpx;
  color: $text-secondary;
  margin: 10rpx 0 14rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
