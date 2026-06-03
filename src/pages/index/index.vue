<template>
  <view class="page">
    <view class="hero" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="hero-deco hero-deco--1" />
      <view class="hero-deco hero-deco--2" />
      <view class="hero-inner">
        <view class="brand-row">
          <view class="brand-logo">
            <text>臻</text>
          </view>
          <view>
            <text class="brand-name">臻选商城</text>
            <text class="brand-slogan">好物甄选 · 安心到家</text>
          </view>
        </view>
        <view class="search-box">
          <IconBadge name="search" size="sm" />
          <text class="search-hint">搜索你想要的宝贝</text>
        </view>
      </view>
    </view>

    <scroll-view scroll-x class="cats" :show-scrollbar="false" enhanced>
      <view class="cats-inner">
        <view class="cat-item" :class="{ on: !activeCategory }" @click="selectCategory('')">
          <view class="cat-ball theme-hot"><text>✨</text></view>
          <text>全部</text>
        </view>
        <view
          v-for="cat in categories"
          :key="cat.id"
          class="cat-item"
          :class="{ on: activeCategory === cat.id }"
          @click="selectCategory(cat.id)"
        >
          <view class="cat-ball" :class="'theme-' + getCategoryMeta(cat.id).theme">
            <text>{{ getCategoryMeta(cat.id).emoji }}</text>
          </view>
          <text>{{ cat.name }}</text>
        </view>
      </view>
    </scroll-view>

    <view class="section-bar">
      <view class="section-bar__title">
        <text class="fire-emoji">🔥</text>
        <text>热销好物</text>
      </view>
      <text class="section-bar__sub">人气精选</text>
    </view>

    <view class="goods-grid">
      <view
        v-for="item in products"
        :key="item.id"
        class="goods-card"
        @click="goDetail(item.id)"
      >
        <view class="goods-cover">
          <image :src="item.image || '/static/placeholder.png'" mode="aspectFill" />
          <view v-if="item.sales > 80" class="goods-badge">热卖</view>
        </view>
        <view class="goods-body">
          <text class="goods-name">{{ item.name }}</text>
          <view class="goods-foot">
            <view class="price price-md">
              <text class="price-symbol">¥</text>{{ item.price }}
            </view>
            <text class="goods-sales">{{ item.sales }}人付款</text>
          </view>
        </view>
      </view>
    </view>

    <view v-if="loading" class="state-tip">加载中...</view>
    <EmptyView
      v-if="!loading && !products.length"
      emoji="🛍"
      title="暂无商品"
      desc="换个分类看看吧"
    />
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getCategories, getProducts } from '../../api/index.js';
import { getCategoryMeta } from '../../utils/categoryIcon.js';
import IconBadge from '../../components/IconBadge.vue';
import EmptyView from '../../components/EmptyView.vue';

const statusBarHeight = uni.getSystemInfoSync().statusBarHeight || 20;
const categories = ref([]);
const products = ref([]);
const activeCategory = ref('');
const loading = ref(false);

async function loadCategories() {
  categories.value = await getCategories();
}

async function loadProducts() {
  loading.value = true;
  try {
    const params = { page: 1, pageSize: 20 };
    if (activeCategory.value) params.category_id = activeCategory.value;
    const data = await getProducts(params);
    products.value = data.list;
  } finally {
    loading.value = false;
  }
}

function selectCategory(id) {
  activeCategory.value = id;
  loadProducts();
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/product/detail?id=${id}` });
}

onMounted(async () => {
  await loadCategories();
  await loadProducts();
});
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  background: $gradient-brand;
  padding: 24rpx 32rpx 48rpx;
  overflow: hidden;
  border-radius: 0 0 40rpx 40rpx;
}
.hero-deco {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}
.hero-deco--1 {
  width: 200rpx;
  height: 200rpx;
  right: -40rpx;
  top: -20rpx;
}
.hero-deco--2 {
  width: 120rpx;
  height: 120rpx;
  left: 60%;
  bottom: 20rpx;
}
.hero-inner {
  position: relative;
  z-index: 1;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 28rpx;
}
.brand-logo {
  width: 88rpx;
  height: 88rpx;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2rpx solid rgba(255, 255, 255, 0.35);
}
.brand-logo text {
  font-size: 44rpx;
  font-weight: 800;
  color: #fff;
}
.brand-name {
  font-size: 40rpx;
  font-weight: 700;
  color: #fff;
  display: block;
  letter-spacing: 2rpx;
}
.brand-slogan {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.88);
  margin-top: 6rpx;
  display: block;
}
.search-box {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: #fff;
  border-radius: $radius-full;
  padding: 20rpx 28rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}
.search-hint {
  font-size: 28rpx;
  color: $text-placeholder;
}

.cats {
  background: $bg-card;
  margin-top: -20rpx;
  margin-left: 24rpx;
  margin-right: 24rpx;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
  white-space: nowrap;
}
.cats-inner {
  display: inline-flex;
  padding: 28rpx 16rpx;
}
.cat-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  width: 120rpx;
  margin: 0 8rpx;
}
.cat-item text:last-child {
  font-size: 24rpx;
  color: $text-secondary;
  margin-top: 10rpx;
}
.cat-item.on text:last-child {
  color: $primary;
  font-weight: 600;
}
.cat-ball {
  width: 88rpx;
  height: 88rpx;
  border-radius: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $bg-muted;
  font-size: 36rpx;
  transition: transform 0.2s;
}
.cat-item.on .cat-ball {
  transform: scale(1.05);
  box-shadow: 0 8rpx 20rpx rgba($primary, 0.2);
}
.theme-hot { background: rgba($primary, 0.12); }
.theme-digital { background: rgba(#74b9ff, 0.15); }
.theme-fashion { background: rgba(#a29bfe, 0.15); }
.theme-beauty { background: rgba(#fd79a8, 0.15); }
.theme-default { background: $bg-muted; }

.fire-emoji { font-size: 36rpx; }

.goods-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 8rpx 20rpx 40rpx;
  gap: 20rpx;
}
.goods-card {
  width: calc(50% - 10rpx);
  background: $bg-card;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-card;
}
.goods-cover {
  position: relative;
  height: 340rpx;
  background: linear-gradient(160deg, $bg-muted, #fff);
}
.goods-cover image {
  width: 100%;
  height: 100%;
}
.goods-badge {
  position: absolute;
  left: 12rpx;
  top: 12rpx;
  background: $gradient-brand;
  color: #fff;
  font-size: 20rpx;
  padding: 6rpx 14rpx;
  border-radius: $radius-sm;
  font-weight: 600;
}
.goods-body {
  padding: 20rpx;
}
.goods-name {
  font-size: 28rpx;
  line-height: 1.45;
  color: $text-primary;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 80rpx;
}
.goods-foot {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 16rpx;
}
.goods-sales {
  font-size: 22rpx;
  color: $text-placeholder;
}
.state-tip {
  text-align: center;
  padding: 40rpx;
  color: $text-secondary;
}
</style>
