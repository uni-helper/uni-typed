<script setup lang="ts">
import type { AdRewardedVideoProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "AdRewardedVideo",
});

const props = defineProps<AdRewardedVideoProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad-rewarded-video v-bind="props">
    <slot></slot>
  </ad-rewarded-video>
</template>
