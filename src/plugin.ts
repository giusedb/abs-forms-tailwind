import type {App} from 'vue';
import {registry} from '@abs-forms/core';
import {AbsForm, AbsField, AbsButton} from '@abs-forms/vue';
import AbsInput from './components/AbsInput.vue';
import AbsSelect from './components/AbsSelect.vue';
import AbsTextarea from './components/AbsTextarea.vue';
import AbsCheckbox from './components/AbsCheckbox.vue';
import AbsRadio from './components/AbsRadio.vue';
import AbsDate from './components/AbsDate.vue';
import AbsDateTime from './components/AbsDateTime.vue';
import AbsRowsLayout from './layouts/AbsRowsLayout.vue';

export function AbsTailwindPlugin(app: App): void {
  registry.registerWidget('text', AbsInput);
  registry.registerWidget('number', AbsInput);
  registry.registerWidget('email', AbsInput);
  registry.registerWidget('password', AbsInput);
  registry.registerWidget('url', AbsInput);
  registry.registerWidget('phone', AbsInput);
  registry.registerWidget('select', AbsSelect);
  registry.registerWidget('textarea', AbsTextarea);
  registry.registerWidget('checkbox', AbsCheckbox);
  registry.registerWidget('radio', AbsRadio);
  registry.registerWidget('date', AbsDate);
  registry.registerWidget('datetime', AbsDateTime);

  registry.registerLayout('row', AbsRowsLayout);

  app.component('AbsForm', AbsForm);
  app.component('AbsField', AbsField);
  app.component('AbsButton', AbsButton);
}
