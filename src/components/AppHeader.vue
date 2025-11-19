<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import ThemeToggle from './ThemeToggle.vue'
import { useTaskStore } from '@/stores/taskStore'

const taskStore = useTaskStore()
const { metrics } = storeToRefs(taskStore)

type InsightKey = 'total' | 'running' | 'completion'

const insights: Array<{ label: string; key: InsightKey; suffix: string }> = [
  {
    label: 'Всего задач',
    key: 'total',
    suffix: '',
  },
  {
    label: 'В работе',
    key: 'running',
    suffix: '',
  },
  {
    label: 'Процент выполнения',
    key: 'completion',
    suffix: '%',
  },
]

const metricCards = computed(() =>
  insights.map((item) => ({
    ...item,
    value: metrics.value[item.key],
  }))
)
</script>

<template>
  <header class="glass-panel relative overflow-hidden rounded-3xl p-8 shadow-raised">
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.25),_transparent_60%)]"
    ></div>

    <div class="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div class="space-y-4">
        <p class="section-heading">Smart Ops</p>
        <div>
          <h1 class="text-3xl font-semibold text-text">Система управления задачами</h1>
          <p class="mt-2 max-w-2xl text-base leading-relaxed text-text-secondary">
            Современная платформа для совместной работы над задачами, построенная на Vue 3 + TypeScript + Pinia. Поддерживает перетаскивание, переключение темы и сохранение данных, позволяя команде синхронизироваться на разных устройствах.
          </p>
        </div>
        <div class="flex flex-wrap gap-3 text-xs text-text-secondary">
          <span class="tag-chip">Vue 3 Composition API</span>
          <span class="tag-chip">Глобальное состояние Pinia</span>
          <span class="tag-chip">Тема Tailwind CSS</span>
          <span class="tag-chip">Оптимизация сборки Vite</span>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        <ThemeToggle />
        <div class="grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-surface-muted/10 p-4">
          <div v-for="item in metricCards" :key="item.key" class="space-y-1 text-center">
            <p class="text-xs uppercase tracking-[0.3em] text-text-subtle">{{ item.label }}</p>
            <p class="text-2xl font-semibold text-text">
              {{ item.value }}
              <span class="text-sm font-medium text-text-secondary">{{ item.suffix }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

