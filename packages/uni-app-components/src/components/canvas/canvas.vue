<script setup lang="ts">
import type { CanvasProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Canvas",
});

const props = defineProps<CanvasProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <canvas v-bind="props">
    <slot></slot>
  </canvas>
</template>
