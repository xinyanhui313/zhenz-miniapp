<template>
  <image
    class="app-icon"
    :src="src"
    :style="{ width: sizeRpx, height: sizeRpx }"
    mode="aspectFit"
  />
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 40 },
});

const sizeRpx = computed(() => `${props.size}rpx`);
const src = computed(() => `/static/icons/${props.name}.png`);
</script>

<style scoped>
.app-icon {
  flex-shrink: 0;
  vertical-align: middle;
}
</style>
