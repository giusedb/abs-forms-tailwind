import type { ThemeColor, ThemeVariant, ThemeSize } from '@abs-forms/core';

// ─── Button Theme ──────────────────────────────────────────────────────────────

export const themeColors: Record<ThemeColor, Record<ThemeVariant, string>> = {
  primary: {
    solid: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700',
    outline: 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 focus:ring-blue-500 dark:bg-transparent dark:text-blue-400 dark:border-blue-500 dark:hover:bg-blue-900/30',
    link: 'bg-transparent text-blue-600 hover:text-blue-800 hover:underline focus:ring-blue-500 dark:text-blue-400 dark:hover:text-blue-300',
    ghost: 'bg-transparent text-blue-600 hover:bg-blue-50 focus:ring-blue-500 dark:text-blue-400 dark:hover:bg-blue-900/30',
    underline: 'bg-transparent text-blue-600 border-b border-blue-600 rounded-none hover:border-blue-800 focus:ring-blue-500 dark:text-blue-400 dark:border-blue-500',
  },
  secondary: {
    solid: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500 dark:bg-gray-600 dark:hover:bg-gray-700',
    outline: 'bg-white text-gray-600 border border-gray-600 hover:bg-gray-50 focus:ring-gray-500 dark:bg-transparent dark:text-gray-400 dark:border-gray-500 dark:hover:bg-gray-800/30',
    link: 'bg-transparent text-gray-600 hover:text-gray-800 hover:underline focus:ring-gray-500 dark:text-gray-400 dark:hover:text-gray-300',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-500 dark:text-gray-400 dark:hover:bg-gray-800/30',
    underline: 'bg-transparent text-gray-600 border-b border-gray-600 rounded-none hover:border-gray-800 focus:ring-gray-500 dark:text-gray-400 dark:border-gray-500',
  },
  success: {
    solid: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 dark:bg-green-600 dark:hover:bg-green-700',
    outline: 'bg-white text-green-600 border border-green-600 hover:bg-green-50 focus:ring-green-500 dark:bg-transparent dark:text-green-400 dark:border-green-500 dark:hover:bg-green-900/30',
    link: 'bg-transparent text-green-600 hover:text-green-800 hover:underline focus:ring-green-500 dark:text-green-400 dark:hover:text-green-300',
    ghost: 'bg-transparent text-green-600 hover:bg-green-50 focus:ring-green-500 dark:text-green-400 dark:hover:bg-green-900/30',
    underline: 'bg-transparent text-green-600 border-b border-green-600 rounded-none hover:border-green-800 focus:ring-green-500 dark:text-green-400 dark:border-green-500',
  },
  danger: {
    solid: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 dark:bg-red-600 dark:hover:bg-red-700',
    outline: 'bg-white text-red-600 border border-red-600 hover:bg-red-50 focus:ring-red-500 dark:bg-transparent dark:text-red-400 dark:border-red-500 dark:hover:bg-red-900/30',
    link: 'bg-transparent text-red-600 hover:text-red-800 hover:underline focus:ring-red-500 dark:text-red-400 dark:hover:text-red-300',
    ghost: 'bg-transparent text-red-600 hover:bg-red-50 focus:ring-red-500 dark:text-red-400 dark:hover:bg-red-900/30',
    underline: 'bg-transparent text-red-600 border-b border-red-600 rounded-none hover:border-red-800 focus:ring-red-500 dark:text-red-400 dark:border-red-500',
  },
  warning: {
    solid: 'bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600',
    outline: 'bg-white text-yellow-600 border border-yellow-500 hover:bg-yellow-50 focus:ring-yellow-500 dark:bg-transparent dark:text-yellow-400 dark:border-yellow-500 dark:hover:bg-yellow-900/30',
    link: 'bg-transparent text-yellow-600 hover:text-yellow-800 hover:underline focus:ring-yellow-500 dark:text-yellow-400 dark:hover:text-yellow-300',
    ghost: 'bg-transparent text-yellow-600 hover:bg-yellow-50 focus:ring-yellow-500 dark:text-yellow-400 dark:hover:bg-yellow-900/30',
    underline: 'bg-transparent text-yellow-600 border-b border-yellow-500 rounded-none hover:border-yellow-700 focus:ring-yellow-500 dark:text-yellow-400 dark:border-yellow-500',
  },
  info: {
    solid: 'bg-cyan-600 text-white hover:bg-cyan-700 focus:ring-cyan-500 dark:bg-cyan-600 dark:hover:bg-cyan-700',
    outline: 'bg-white text-cyan-600 border border-cyan-600 hover:bg-cyan-50 focus:ring-cyan-500 dark:bg-transparent dark:text-cyan-400 dark:border-cyan-500 dark:hover:bg-cyan-900/30',
    link: 'bg-transparent text-cyan-600 hover:text-cyan-800 hover:underline focus:ring-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300',
    ghost: 'bg-transparent text-cyan-600 hover:bg-cyan-50 focus:ring-cyan-500 dark:text-cyan-400 dark:hover:bg-cyan-900/30',
    underline: 'bg-transparent text-cyan-600 border-b border-cyan-600 rounded-none hover:border-cyan-800 focus:ring-cyan-500 dark:text-cyan-400 dark:border-cyan-500',
  },
  light: {
    solid: 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600',
    outline: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-400 dark:bg-transparent dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-800/30',
    link: 'bg-transparent text-gray-700 hover:text-gray-900 hover:underline focus:ring-gray-400 dark:text-gray-300 dark:hover:text-white',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-400 dark:text-gray-300 dark:hover:bg-gray-800/30',
    underline: 'bg-transparent text-gray-700 border-b border-gray-300 rounded-none hover:border-gray-700 focus:ring-gray-400 dark:text-gray-300 dark:border-gray-600',
  },
  dark: {
    solid: 'bg-gray-800 text-white hover:bg-gray-900 focus:ring-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600',
    outline: 'bg-white text-gray-800 border border-gray-800 hover:bg-gray-50 focus:ring-gray-700 dark:bg-transparent dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-800/30',
    link: 'bg-transparent text-gray-800 hover:text-gray-900 hover:underline focus:ring-gray-700 dark:text-gray-200 dark:hover:text-white',
    ghost: 'bg-transparent text-gray-800 hover:bg-gray-100 focus:ring-gray-700 dark:text-gray-200 dark:hover:bg-gray-800/30',
    underline: 'bg-transparent text-gray-800 border-b border-gray-800 rounded-none hover:border-gray-900 focus:ring-gray-700 dark:text-gray-200 dark:border-gray-500',
  },
};

export const themeSizes: Record<ThemeSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
};

export function getButtonClasses(
  color: ThemeColor = 'primary',
  variant: ThemeVariant = 'solid',
  size: ThemeSize = 'md',
): string {
  const base = 'inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2';
  const colorClasses = themeColors[color][variant];
  const sizeClasses = themeSizes[size];
  return `${base} ${colorClasses} ${sizeClasses}`;
}

// ─── Widget Theme ──────────────────────────────────────────────────────────────

/** Base input class (shared by text, number, email, password, url, phone, date) */
export const inputBase =
  'block w-full rounded-md border px-3 py-2 text-sm shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500';

/** Default (valid) border */
export const inputDefault = 'border-gray-300 dark:border-gray-600';

/** Error state */
export const inputError =
  'border-red-500 text-red-900 dark:text-red-400 placeholder-red-300 focus:ring-red-500 focus:border-red-500';

/** Disabled state */
export const inputDisabled = 'opacity-50 cursor-not-allowed bg-gray-50 dark:bg-gray-700';

/** Readonly state */
export const inputReadonly = 'bg-gray-50 dark:bg-gray-700 cursor-default';

/** Textarea additions */
export const textareaBase = inputBase + ' resize-y';

/** Select additions */
export const selectBase = inputBase;

/** Checkbox */
export const checkboxBase =
  'h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-blue-600 focus:ring-blue-500';

/** Radio */
export const radioBase =
  'h-4 w-4 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-blue-600 focus:ring-blue-500';

/** Field label */
export const fieldLabel = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';

/** Field help text */
export const fieldHelp = 'mt-1 text-sm text-gray-500 dark:text-gray-400';

/** Field error text */
export const fieldError = 'mt-1 text-sm text-red-600 dark:text-red-400';

/** Compute the full `:class` for an input-type widget */
export function getInputClasses(opts: {
  hasError?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  cssClass?: string;
}): string {
  const parts = [inputBase];
  parts.push(opts.hasError ? inputError : inputDefault);
  if (opts.disabled) parts.push(inputDisabled);
  if (opts.readonly) parts.push(inputReadonly);
  if (opts.cssClass) parts.push(opts.cssClass);
  return parts.join(' ');
}

/** Compute the full `:class` for a textarea widget */
export function getTextareaClasses(opts: {
  hasError?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  cssClass?: string;
}): string {
  const parts = [textareaBase];
  parts.push(opts.hasError ? inputError : inputDefault);
  if (opts.disabled) parts.push(inputDisabled);
  if (opts.readonly) parts.push(inputReadonly);
  if (opts.cssClass) parts.push(opts.cssClass);
  return parts.join(' ');
}

/** Compute the full `:class` for a select widget */
export function getSelectClasses(opts: {
  hasError?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  cssClass?: string;
}): string {
  const parts = [selectBase];
  parts.push(opts.hasError ? inputError : inputDefault);
  if (opts.disabled) parts.push(inputDisabled);
  if (opts.readonly) parts.push(inputReadonly);
  if (opts.cssClass) parts.push(opts.cssClass);
  return parts.join(' ');
}

/** Compute the `:class` for a checkbox input */
export function getCheckboxClasses(opts: {
  disabled?: boolean;
  cssClass?: string;
}): string {
  const parts = [checkboxBase];
  if (opts.disabled) parts.push('opacity-50 cursor-not-allowed');
  if (opts.cssClass) parts.push(opts.cssClass);
  return parts.join(' ');
}

/** Compute the `:class` for a radio input */
export function getRadioClasses(opts: {
  disabled?: boolean;
  cssClass?: string;
}): string {
  const parts = [radioBase];
  if (opts.disabled) parts.push('opacity-50 cursor-not-allowed');
  if (opts.cssClass) parts.push(opts.cssClass);
  return parts.join(' ');
}

