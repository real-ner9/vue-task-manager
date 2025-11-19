<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '@/types/task'
import { PRIORITY_COLOR, PRIORITY_LABEL } from '@/types/task'

const props = defineProps<{
  task: Task
}>()

const priorityClass = computed(() => PRIORITY_COLOR[props.task.priority])

const dueDisplay = computed(() => {
  if (!props.task.dueDate) return 'Не установлено'
  return new Intl.DateTimeFormat('ru-RU', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(props.task.dueDate))
})

const isOverdue = computed(() => {
  if (!props.task.dueDate) return false
  return new Date(props.task.dueDate) < new Date()
})
</script>

<template>
  <article class="w-full rounded-2xl border border-white/5 bg-surface-elevated/90 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-raised">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="font-medium text-text">{{ task.title }}</p>
        <p class="mt-1 text-sm text-text-secondary leading-relaxed">{{ task.description }}</p>
      </div>
      <span
        class="whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wider"
        :class="priorityClass"
      >
        {{ PRIORITY_LABEL[task.priority] }}
      </span>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-2 text-xs text-text-secondary">
      <div class="flex items-center gap-1 rounded-full bg-surface-muted/50 px-2 py-1">
        <span>⏱</span>
        <span>{{ task.estimation }} pt</span>
      </div>
      <div
        class="flex items-center gap-1 rounded-full px-2 py-1"
        :class="[
          'bg-surface-muted/50',
          isOverdue ? 'text-rose-400' : 'text-text-secondary',
        ]"
      >
        <span>📅</span>
        <span>{{ dueDisplay }}</span>
      </div>
      <div class="flex items-center gap-1 rounded-full bg-surface-muted/50 px-2 py-1">
        💬
        <span>{{ task.comments }}</span>
      </div>
      <div class="flex items-center gap-1 rounded-full bg-surface-muted/50 px-2 py-1">
        📎
        <span>{{ task.attachments }}</span>
      </div>
    </div>

    <div class="mt-3 flex flex-wrap gap-2">
      <span v-for="tag in task.tags" :key="tag" class="tag-chip">
        {{ tag }}
      </span>
    </div>
  </article>
</template>

