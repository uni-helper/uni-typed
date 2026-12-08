<script setup lang="ts">
import type { InputProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Input",
});

const props = defineProps<InputProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <input v-bind="props">
    <slot></slot>
  </input>
</template>
