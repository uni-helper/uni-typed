<script setup lang="ts">
import type { AdProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Ad",
});

const props = defineProps<AdProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad v-bind="props">
    <slot></slot>
  </ad>
</template>
