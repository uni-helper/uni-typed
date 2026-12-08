<script setup lang="ts">
import type { ViewProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "View",
});

const props = defineProps<ViewProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <view v-bind="props">
    <slot></slot>
  </view>
</template>
