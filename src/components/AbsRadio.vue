<script setup lang="ts" >
import type {FormFieldSchema, FieldOption} from '@abs-forms/core';
import {getRadioClasses} from '../../theme';

const props = defineProps<{
  modelValue?: unknown;
  field: FormFieldSchema;
  disabled?: boolean;
  errors?: string[];
  options?: FieldOption[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: unknown];
  blur: [];
}>();

function onChange(value: unknown): void {
  emit('update:modelValue', value);
}

function onBlur(): void {
  emit('blur');
}

function radioClasses(optionDisable?: boolean): string {
  return getRadioClasses({
    disabled: props.disabled || optionDisable,
    cssClass: props.field.cssClass,
  });
}
</script >

<template >
  <div class="flex flex-col gap-2" >
    <label v-for="option in options"
           :key="String(option.value)"
           class="flex items-center" >
      <input type="radio"
             :name="`abs-radio-${field.name}`"
             :value="option.value"
             :checked="modelValue === option.value"
             :disabled="disabled || option.disable"
             :class="radioClasses(option.disable)"
             @change="onChange(option.value)"
             @blur="onBlur" />
      <span class="ml-2 text-sm text-gray-700 dark:text-gray-300" >{{ option.label }}</span >
    </label >
  </div >
</template >
