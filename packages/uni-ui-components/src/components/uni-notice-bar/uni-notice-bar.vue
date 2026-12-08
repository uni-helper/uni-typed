<script setup lang="ts">
import type { UniNoticeBarProps } from "@uni-helper/uni-ui-types";

defineOptions({
  name: "UniNoticeBar",
});

const props = defineProps<UniNoticeBarProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <uni-notice-bar v-bind="props">
    <slot></slot>
  </uni-notice-bar>
</template>
