<script setup lang="ts">
import type { AdInteractiveProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "AdInteractive",
});

const props = defineProps<AdInteractiveProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad-interactive v-bind="props">
    <slot></slot>
  </ad-interactive>
</template>
