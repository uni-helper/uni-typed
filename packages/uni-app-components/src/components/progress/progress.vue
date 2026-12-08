<script setup lang="ts">
import type { ProgressProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Progress",
});

const props = defineProps<ProgressProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <progress v-bind="props">
    <slot></slot>
  </progress>
</template>
