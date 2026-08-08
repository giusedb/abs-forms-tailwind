<script setup lang="ts" >
import {computed} from 'vue';
import type {FormFieldSchema} from '@abs-forms/core';
import {getCheckboxClasses} from '../../theme';

const props = defineProps<{
  modelValue?: boolean;
  field: FormFieldSchema;
  disabled?: boolean;
  errors?: string[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  blur: [];
}>();

const classes = computed(() =>
  getCheckboxClasses({
    disabled: props.disabled,
    cssClass: props.field.cssClass,
  }),
);

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
}

function onBlur(): void {
  emit('blur');
}
</script >

<template >
  <input :id="`abs-field-${field.name}`"
         type="checkbox"
         :checked="!!modelValue"
         :disabled="disabled"
         :class="classes"
         v-bind="field.attrs"
         @change="onChange"
         @blur="onBlur" />
</template >
