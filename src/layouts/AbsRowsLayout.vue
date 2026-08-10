<script setup lang="ts" >
import {computed} from 'vue';
import type {FormFieldSchema} from '@abs-forms/core';
import {Form} from '@abs-forms/core';
import AbsField from '@abs-forms/vue/src/components/AbsField.vue';
import {useFormButtons} from '@abs-forms/vue/src/composables/useFormButtons';
import AbsButton from '../components/AbsButton.vue';

const props = defineProps<{
  form: Form;
  formVersion: number;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  signal: [signal: string];
}>();

const fields = computed(() => props.form.fields);
const fieldDefs = computed(() => {
  return [...fields.value.values()].map((f) => f.schema);
});

const visibleFields = computed(() => {
  // Access formVersion to create a reactive dependency — forces
  // re-evaluation whenever any field value changes.
  void props.formVersion;
  const formValues = props.form.getData();
  return fieldDefs.value.filter((field) => {
    if (!field.show) return true;
    const fieldInstance = fields.value.get(field.name);
    if (!fieldInstance) return true;
    return fieldInstance.computeVisible(formValues);
  });
});

const {buttonGroups, hasButtons} = useFormButtons(props.form);

function getErrors(field: FormFieldSchema): string[] {
  return fields.value.get(field.name)?.state?.errors ?? [];
}

function onButtonSignal(signal: string): void {
  emit('signal', signal);
}
</script >

<template >
  <div >
    <div class="grid grid-cols-12 gap-2" >
      <div v-for="field in visibleFields"
           :key="field.name"
           :class="`col-span-${field.colSpan || 12}`" >
        <label v-if="field.label"
               :for="`abs-field-${field.name}`"
               class="abs-label" >
          {{ field.label }}
        </label >

        <AbsField :field="field"
                  :form="form"
                  :disabled="disabled" />

        <p v-if="field.help" class="abs-help" >{{ field.help }}</p >
        <p v-for="error in getErrors(field)"
           :key="error"
           class="abs-error" >{{ error }}</p >
      </div >
    </div >

    <div v-if="hasButtons"
         class="abs-buttons mt-6 flex items-center gap-3" >
      <div class="flex items-center gap-3" >
        <AbsButton v-for="button in buttonGroups.left"
                   :key="button.id"
                   :button="button"
                   @signal="onButtonSignal" />
      </div >

      <div class="flex-1" ></div >

      <div class="flex items-center gap-3" >
        <AbsButton v-for="button in buttonGroups.secondary"
                   :key="button.id"
                   :button="button"
                   @signal="onButtonSignal" />

        <AbsButton v-for="button in buttonGroups.primary"
                   :key="button.id"
                   :button="button"
                   @signal="onButtonSignal" />
      </div >

      <div class="flex items-center gap-3" >
        <AbsButton v-for="button in buttonGroups.right"
                   :key="button.id"
                   :button="button"
                   @signal="onButtonSignal" />
      </div >
    </div >
  </div >
</template >
