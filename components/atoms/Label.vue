<template>
  <label
    :class="['block text-sm font-medium text-gray-700 mb-2', className]"
    v-bind="$attrs"
  >
    <slot />
    <span v-if="required" class="text-red-500 ml-1">*</span>
  </label>
</template>

<script setup lang="ts">
interface Props {
  required?: boolean;
  className?: string;
}

withDefaults(defineProps<Props>(), {
  required: false,
  className: '',
});

defineOptions({
  inheritAttrs: false,
});
</script>
