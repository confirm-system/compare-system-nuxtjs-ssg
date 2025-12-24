<template>
  <div
    :class="[
      'bg-white rounded-lg shadow',
      paddingClasses[padding],
      className
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
}

withDefaults(defineProps<Props>(), {
  padding: 'md',
  className: '',
});

const paddingClasses = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};
</script>
