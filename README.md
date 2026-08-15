# @abs-forms/tailwind

Tailwind CSS styling for abs-forms. Provides styled widget components and a grid-based layout for Vue 3 forms.

## Install

```bash
npm install @abs-forms/tailwind @abs-forms/vue @abs-forms/core
```

## Setup

### 1. Register the plugin

```ts
import { createApp } from 'vue';
import App from './App.vue';
import { AbsTailwindPlugin } from '@abs-forms/tailwind';
import '@abs-forms/tailwind/base.css';

const app = createApp(App);
app.use(AbsTailwindPlugin);
app.mount('#app');
```

### 2. Import CSS

```css
@import '@abs-forms/tailwind/base.css';
```

## Usage

```vue
<template>
  <AbsForm :schema="schema" v-model="data" @submit="handleSubmit" />
</template>

<script setup>
import { ref } from 'vue';
import { AbsForm } from '@abs-forms/vue';

const schema = {
  fields: [
    { name: 'name', label: 'Name', widget: 'text', mandatory: true },
    { name: 'age', label: 'Age', widget: 'number', widgetOptions: { positive: true, integer: true } },
  ],
  buttons: [
    { id: 'submit', label: 'Save', signal: 'save', position: 'primary', color: 'primary' },
  ],
};

const data = ref({});
function handleSubmit(data) { console.log(data); }
</script>
```

## What's Included

- Widget components: `AbsInput`, `AbsSelect`, `AbsTextarea`, `AbsCheckbox`, `AbsRadio`, `AbsDate`, `AbsDateTime`
- Layout: `AbsRowsLayout` (CSS grid, 12-column)
- Theme system with dark mode support

## Documentation

See the [wiki](./wiki/) for full component reference and extensibility guides.

## License

[MIT](./LICENSE)
