<script setup lang="ts" >
import type {FormButton} from '@abs-forms/core';
import {getButtonClasses} from '../../theme';

const props = defineProps<{
  button: FormButton;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  signal: [signal: string];
}>();

function handleClick(): void {
  if (props.disabled) return;
  emit('signal', props.button.signal);
}
</script >

<template >
  <button
    type="button"
    :disabled="disabled"
    :class="getButtonClasses(button.color, button.variant, button.size)"
    @click="handleClick" >
    <span v-if="button.icon" :class="button.icon" class="mr-2" ></span >
    {{ button.label }}
  </button >
</template >
