<script setup lang="ts">
import { computed } from 'vue'
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
  storageKey: 'smart-task-manager:theme',
})

const toggle = useToggle(isDark)
const label = computed(() => (isDark.value ? 'Переключить на светлую тему' : 'Переключить на темную тему'))
</script>

<template>
  <button
    type="button"
    :aria-pressed="isDark"
    class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
    :title="label"
    @click="toggle()"
  >
    <span class="relative flex h-5 w-5 items-center justify-center">
      <span
        class="absolute inset-0 rounded-full bg-gradient-to-tr from-brand/60 to-brand-soft/60 opacity-50 blur"
      ></span>
      <span v-if="isDark" class="relative text-lg">🌙</span>
      <span v-else class="relative text-lg">☀️</span>
    </span>
    <span class="text-xs uppercase tracking-widest text-text-secondary">
      {{ isDark ? 'Темная' : 'Светлая' }}
    </span>
  </button>
</template>

