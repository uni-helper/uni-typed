<script setup lang="ts">
import type { AdContentPageProps } from "@uni-helper/uni-app-types";

defineOptions({
  name: "AdContentPage",
});

const props = defineProps<AdContentPageProps>();

defineExpose<Record<string, unknown>>(props);
</script>

<template>
  <ad-content-page v-bind="props">
    <slot></slot>
  </ad-content-page>
</template>
