<script setup lang="ts" >
import {computed} from 'vue';
import type {FormFieldSchema, FieldOption} from '@abs-forms/core';
import {getSelectClasses} from '../../theme';

const props = defineProps<{
  modelValue?: unknown;
  field: FormFieldSchema;
  disabled?: boolean;
  readonly?: boolean;
  errors?: string[];
  options?: FieldOption[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: unknown];
  blur: [];
}>();

const selectedValue = computed(() => {
  return props.modelValue ?? '';
});

const classes = computed(() =>
  getSelectClasses({
    hasError: !!props.errors?.length,
    disabled: props.disabled,
    readonly: props.readonly,
    cssClass: props.field.cssClass,
  }),
);

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
}

function onBlur(): void {
  emit('blur');
}
</script >

<template >
  <select :id="`abs-field-${field.name}`"
          :value="selectedValue"
          :disabled="disabled"
          :readonly="readonly"
          :class="classes"
          @change="onChange"
          @blur="onBlur" >
    <option value="" disabled >{{ field.placeholder ?? 'Select...' }}</option >
    <option v-for="option in options"
            :key="String(option.value)"
            :value="option.value"
            :disabled="option.disable" >
      {{ option.label }}
    </option >
  </select >
</template >
