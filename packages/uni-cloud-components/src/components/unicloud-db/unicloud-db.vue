<script setup lang="ts">
import type {
  UnicloudDbInstance,
  UnicloudDbProps,
} from "@uni-helper/uni-cloud-types";
import { ref } from "vue";

defineOptions({
  name: "UnicloudDb",
});

const props = defineProps<UnicloudDbProps>();

const inner = ref<UnicloudDbInstance>();

// <script setup> 默认关闭实例。这里同时转发 props 和内部组件方法，让实例类型成立。
defineExpose(
  new Proxy({} as Record<string, unknown>, {
    get: (_, key) =>
      key in props
        ? props[key as keyof typeof props]
        : inner.value?.[key as keyof UnicloudDbInstance],
    has: (_, key) => key in props || key in (inner.value ?? {}),
  }),
);
</script>

<template>
  <unicloud-db ref="inner" v-bind="props">
    <slot></slot>
  </unicloud-db>
</template>
