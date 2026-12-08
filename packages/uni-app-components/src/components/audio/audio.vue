<script setup lang="ts">
import type { AudioProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "Audio",
});

const props = defineProps<AudioProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <audio v-bind="props">
    <slot></slot>
  </audio>
</template>
