<template>
  <view class="icon-badge" :class="['theme-' + theme, 'size-' + size]">
    <text class="emoji">{{ emoji }}</text>
  </view>
</template>

<script setup>
import { computed } from 'vue';
import { ICON_MAP } from '../utils/icons.js';

const props = defineProps({
  name: { type: String, required: true },
  size: { type: String, default: 'md' },
  theme: { type: String, default: '' },
});

const meta = computed(() => ICON_MAP[props.name] || { emoji: '•', theme: 'gray' });
const emoji = computed(() => meta.value.emoji);
const theme = computed(() => props.theme || meta.value.theme);
</script>

<style lang="scss" scoped>
.icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: $radius-md;
  flex-shrink: 0;
}
.emoji {
  line-height: 1;
}
.size-sm {
  width: 44rpx;
  height: 44rpx;
  .emoji { font-size: 24rpx; }
}
.size-md {
  width: 56rpx;
  height: 56rpx;
  .emoji { font-size: 30rpx; }
}
.size-lg {
  width: 72rpx;
  height: 72rpx;
  .emoji { font-size: 38rpx; }
}
.size-xl {
  width: 88rpx;
  height: 88rpx;
  .emoji { font-size: 44rpx; }
}

.theme-gray { background: $bg-muted; }
.theme-hot { background: rgba($primary, 0.12); }
.theme-cart { background: rgba($accent, 0.2); }
.theme-order { background: rgba(#74b9ff, 0.15); }
.theme-gift { background: rgba($primary-light, 0.15); }
.theme-shield { background: rgba(#55efc4, 0.2); }
.theme-loc { background: rgba(#a29bfe, 0.15); }
.theme-phone { background: rgba(#81ecec, 0.25); }
.theme-danger { background: rgba($primary, 0.1); }
.theme-empty { background: $bg-muted; }
.theme-user { background: rgba($primary, 0.1); }
.theme-home { background: rgba($primary, 0.12); }
.theme-cat { background: rgba($accent, 0.15); }
</style>
