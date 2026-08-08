<script setup lang="ts" >
import {computed, ref} from 'vue';
import type {FormFieldSchema} from '@abs-forms/core';
import {getInputClasses} from '../../theme';

const props = defineProps<{
  modelValue?: Date | null;
  field: FormFieldSchema;
  disabled?: boolean;
  readonly?: boolean;
  errors?: string[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: Date | null];
  blur: [];
}>();

const popoverOpen = ref(false);
const popoverRef = ref<HTMLDivElement | null>(null);

const showCalendar = computed(() => !!props.field.widgetOptions?.showCalendar);

const localDate = computed(() => {
  if (!props.modelValue || !(props.modelValue instanceof Date)) return '';
  const y = props.modelValue.getFullYear();
  const m = String(props.modelValue.getMonth() + 1).padStart(2, '0');
  const d = String(props.modelValue.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
});

const localTime = computed(() => {
  if (!props.modelValue || !(props.modelValue instanceof Date)) return '00:00';
  const h = String(props.modelValue.getHours()).padStart(2, '0');
  const m = String(props.modelValue.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
});

const datetimeLocalValue = computed(() => {
  if (!props.modelValue || !(props.modelValue instanceof Date)) return '';
  return `${localDate.value}T${localTime.value}`;
});

const min = computed(() => props.field.widgetOptions?.min);
const max = computed(() => props.field.widgetOptions?.max);

const classes = computed(() =>
  getInputClasses({
    hasError: !!props.errors?.length,
    disabled: props.disabled,
    readonly: props.readonly,
    cssClass: props.field.cssClass,
  }),
);

function onDatetimeInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (!target.value) {
    emit('update:modelValue', null);
    return;
  }
  const date = new Date(target.value);
  if (!isNaN(date.getTime())) {
    emit('update:modelValue', date);
  }
}

function onDateInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (!target.value) {
    emit('update:modelValue', null);
    return;
  }
  const parts = target.value.split('-').map(Number);
  if (parts.length === 3) {
    const current = props.modelValue instanceof Date ? props.modelValue : new Date();
    const newDate = new Date(parts[0], parts[1] - 1, parts[2], current.getHours(), current.getMinutes(), 0, 0);
    emit('update:modelValue', newDate);
  }
}

function onTimeInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (!target.value) return;
  const [h, m] = target.value.split(':').map(Number);
  if (props.modelValue instanceof Date) {
    const newDate = new Date(props.modelValue);
    newDate.setHours(h, m, 0, 0);
    emit('update:modelValue', newDate);
  } else {
    const now = new Date();
    const newDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
    emit('update:modelValue', newDate);
  }
}

function onBlur(): void {
  emit('blur');
}

function togglePopover(): void {
  popoverOpen.value = !popoverOpen.value;
}

function closePopover(): void {
  popoverOpen.value = false;
}

// Calendar state
const calendarMonth = computed(() => {
  return props.modelValue instanceof Date ? props.modelValue.getMonth() : new Date().getMonth();
});

const calendarYear = computed(() => {
  return props.modelValue instanceof Date ? props.modelValue.getFullYear() : new Date().getFullYear();
});

const calendarDays = computed(() => {
  const year = calendarYear.value;
  const month = calendarMonth.value;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
});

const calendarMonthName = computed(() => {
  return new Date(calendarYear.value, calendarMonth.value).toLocaleString('default', {month: 'long'});
});

function prevMonth(): void {
  const current = props.modelValue instanceof Date ? props.modelValue : new Date();
  const newDate = new Date(current.getFullYear(), current.getMonth() - 1, current.getDate(), current.getHours(), current.getMinutes(), 0, 0);
  emit('update:modelValue', newDate);
}

function nextMonth(): void {
  const current = props.modelValue instanceof Date ? props.modelValue : new Date();
  const newDate = new Date(current.getFullYear(), current.getMonth() + 1, current.getDate(), current.getHours(), current.getMinutes(), 0, 0);
  emit('update:modelValue', newDate);
}

function selectDay(day: number): void {
  const current = props.modelValue instanceof Date ? props.modelValue : new Date();
  const newDate = new Date(current.getFullYear(), current.getMonth(), day, current.getHours(), current.getMinutes(), 0, 0);
  emit('update:modelValue', newDate);
  popoverOpen.value = false;
}
</script >

<template >
  <div class="relative inline-flex items-center gap-2" >
    <input :id="`abs-field-${field.name}`"
           type="datetime-local"
           :value="datetimeLocalValue"
           :min="min"
           :max="max"
           :disabled="disabled"
           :readonly="readonly"
           :class="classes"
           v-bind="field.attrs"
           @input="onDatetimeInput"
           @blur="onBlur" />

    <button v-if="showCalendar"
            ref="popoverRef"
            type="button"
            class="inline-flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            :disabled="disabled"
            @click="togglePopover" >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg >
    </button >

    <div v-if="showCalendar && popoverOpen"
         class="absolute z-50 top-full left-0 mt-2 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg" >
      <div class="flex items-center justify-between mb-3" >
        <button type="button"
                class="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                @click="prevMonth" >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg >
        </button >
        <span class="text-sm font-medium text-gray-900 dark:text-white" >
          {{ calendarMonthName }} {{ calendarYear }}
        </span >
        <button type="button"
                class="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                @click="nextMonth" >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg >
        </button >
      </div >

      <div class="grid grid-cols-7 gap-1" >
        <div v-for="day in ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']"
             :key="day"
             class="text-xs text-center text-gray-500 dark:text-gray-400 py-1" >
          {{ day }}
        </div >
        <button v-for="(day, index) in calendarDays"
                :key="index"
                type="button"
                :disabled="!day"
                :class="[
                  'w-8 h-8 text-sm rounded-md',
                  day
                    ? 'hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-900 dark:text-white'
                    : 'text-gray-300 dark:text-gray-600 cursor-not-allowed',
                  day === modelValue?.getDate() &&
                    calendarMonth === modelValue?.getMonth() &&
                    calendarYear === modelValue?.getFullYear()
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : '',
                ]"
                @click="day && selectDay(day)" >
          {{ day }}
        </button >
      </div >

      <button type="button"
              class="mt-3 w-full px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              @click="closePopover" >
        Done
      </button >
    </div >
  </div >
</template >
