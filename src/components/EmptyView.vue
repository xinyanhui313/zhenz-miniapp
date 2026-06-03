<template>
  <view class="empty-view">
    <view class="empty-icon-wrap">
      <text class="empty-emoji">{{ emoji }}</text>
    </view>
    <text class="empty-title">{{ title }}</text>
    <text v-if="desc" class="empty-desc">{{ desc }}</text>
    <slot />
  </view>
</template>

<script setup>
defineProps({
  emoji: { type: String, default: '📭' },
  title: { type: String, default: '暂无数据' },
  desc: { type: String, default: '' },
});
</script>

<style lang="scss" scoped>
.empty-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 48rpx;
}
.empty-icon-wrap {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  background: linear-gradient(145deg, $bg-muted, $bg-card);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
  box-shadow: $shadow-sm;
}
.empty-emoji {
  font-size: 72rpx;
}
.empty-title {
  font-size: 30rpx;
  color: $text-primary;
  font-weight: 500;
}
.empty-desc {
  font-size: 26rpx;
  color: $text-secondary;
  margin-top: 12rpx;
}
</style>
