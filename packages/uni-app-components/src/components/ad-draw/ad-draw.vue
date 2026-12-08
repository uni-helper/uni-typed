<script setup lang="ts">
import type { AdDrawProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "AdDraw",
});

const props = defineProps<AdDrawProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad-draw v-bind="props">
    <slot></slot>
  </ad-draw>
</template>
