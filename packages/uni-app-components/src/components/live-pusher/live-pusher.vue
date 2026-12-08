<script setup lang="ts">
import type { LivePusherProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "LivePusher",
});

const props = defineProps<LivePusherProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <live-pusher v-bind="props">
    <slot></slot>
  </live-pusher>
</template>
