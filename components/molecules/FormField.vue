<template>
  <div>
    <AtomsLabel :html-for="fieldId" :required="required">
      {{ label }}
    </AtomsLabel>
    <AtomsInput
      :id="fieldId"
      :model-value="modelValue"
      :error="error"
      :class="inputClassName"
      v-bind="$attrs"
      @update:model-value="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string;
  modelValue?: string;
  error?: string;
  required?: boolean;
  inputClassName?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  error: '',
  required: false,
  inputClassName: '',
});

defineEmits<{
  'update:modelValue': [value: string];
}>();

const fieldId = computed(() => `field-${props.label.toLowerCase().replace(/\s+/g, '-')}`);

defineOptions({
  inheritAttrs: false,
});
</script>
