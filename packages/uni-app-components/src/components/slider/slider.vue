<script setup lang="ts">
import type { SliderProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Slider",
});

const props = defineProps<SliderProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <slider v-bind="props">
    <slot></slot>
  </slider>
</template>
