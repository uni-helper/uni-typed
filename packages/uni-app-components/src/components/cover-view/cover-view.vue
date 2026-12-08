<script setup lang="ts">
import type { CoverViewProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "CoverView",
});

const props = defineProps<CoverViewProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <cover-view v-bind="props">
    <slot></slot>
  </cover-view>
</template>
