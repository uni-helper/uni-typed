<script setup lang="ts">
import type { AdFullscreenVideoProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "AdFullscreenVideo",
});

const props = defineProps<AdFullscreenVideoProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad-fullscreen-video v-bind="props">
    <slot></slot>
  </ad-fullscreen-video>
</template>
