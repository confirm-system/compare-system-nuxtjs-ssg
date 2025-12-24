<template>
  <div>
    <textarea
      :class="[
        'w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-blue-500 focus:border-blue-500',
        error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : '',
        className
      ]"
      v-bind="$attrs"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: string;
  error?: string;
  className?: string;
}

withDefaults(defineProps<Props>(), {
  modelValue: '',
  error: '',
  className: '',
});

defineEmits<{
  'update:modelValue': [value: string];
}>();

defineOptions({
  inheritAttrs: false,
});
</script>
