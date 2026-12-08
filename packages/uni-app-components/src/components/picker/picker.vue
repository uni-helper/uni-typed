<script setup lang="ts">
import type { PickerProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Picker",
});

const props = defineProps<PickerProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <picker v-bind="props">
    <slot></slot>
  </picker>
</template>
