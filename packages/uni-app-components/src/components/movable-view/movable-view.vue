<script setup lang="ts">
import type { MovableViewProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "MovableView",
});

const props = defineProps<MovableViewProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <movable-view v-bind="props">
    <slot></slot>
  </movable-view>
</template>
