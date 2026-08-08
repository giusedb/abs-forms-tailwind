<script setup lang="ts" >
import {computed} from 'vue';
import type {FormFieldSchema} from '@abs-forms/core';
import {getInputClasses} from '../../theme';

const props = defineProps<{
  modelValue?: unknown;
  field: FormFieldSchema;
  disabled?: boolean;
  readonly?: boolean;
  errors?: string[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: unknown];
  blur: [];
}>();

const inputType = computed(() => {
  const widget = props.field.widget ?? 'text';
  const typeMap: Record<string, string> = {
    text: 'text',
    number: 'number',
    email: 'email',
    password: 'password',
    url: 'url',
    phone: 'tel',
  };
  return typeMap[widget] ?? 'text';
});

const inputValue = computed(() => {
  if (props.modelValue === undefined || props.modelValue === null) return '';
  return String(props.modelValue);
});

const classes = computed(() =>
  getInputClasses({
    hasError: !!props.errors?.length,
    disabled: props.disabled,
    readonly: props.readonly,
    cssClass: props.field.cssClass,
  }),
);

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  let value: unknown = target.value;

  if (inputType.value === 'number') {
    value = target.value === '' ? '' : Number(target.value);
  }

  emit('update:modelValue', value);
}

function onBlur(): void {
  emit('blur');
}
</script >

<template >
  <input :id="`abs-field-${field.name}`"
         :type="inputType"
         :value="inputValue"
         :placeholder="field.placeholder"
         :disabled="disabled"
         :readonly="readonly"
         :class="classes"
         v-bind="field.attrs"
         @input="onInput"
         @blur="onBlur" />
</template >
