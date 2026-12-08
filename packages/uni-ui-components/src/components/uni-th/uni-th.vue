<script setup lang="ts">
import type { UniThProps } from "@uni-helper/uni-ui-types";

defineOptions({
  name: "UniTh",
});

const props = defineProps<UniThProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <uni-th v-bind="props">
    <slot></slot>
  </uni-th>
</template>
