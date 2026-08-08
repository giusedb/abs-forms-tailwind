<script setup lang="ts" >
import {computed} from 'vue';
import type {FormFieldSchema} from '@abs-forms/core';
import {getTextareaClasses} from '../../theme';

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

const textValue = computed(() => {
  if (props.modelValue === undefined || props.modelValue === null) return '';
  return String(props.modelValue);
});

const rows = computed(() => {
  return props.field.widgetOptions?.rows ?? 4;
});

const classes = computed(() =>
  getTextareaClasses({
    hasError: !!props.errors?.length,
    disabled: props.disabled,
    readonly: props.readonly,
    cssClass: props.field.cssClass,
  }),
);

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}

function onBlur(): void {
  emit('blur');
}
</script >

<template >
  <textarea :id="`abs-field-${field.name}`"
            :value="textValue"
            :placeholder="field.placeholder"
            :disabled="disabled"
            :readonly="readonly"
            :rows="rows"
            :class="classes"
            v-bind="field.attrs"
            @input="onInput"
            @blur="onBlur" />
</template >
