<script setup lang="ts">
import { reactive } from 'vue'
import type { TaskPriority, TaskStatus } from '@/types/task'
import { useTaskStore } from '@/stores/taskStore'

const props = defineProps<{
  status: TaskStatus
}>()

const emit = defineEmits<{
  (e: 'submitted'): void
  (e: 'cancel'): void
}>()

const taskStore = useTaskStore()

const form = reactive({
  title: '',
  description: '',
  priority: 'medium' as TaskPriority,
  estimation: 1,
  dueDate: '',
  tags: '',
})

function reset() {
  form.title = ''
  form.description = ''
  form.priority = 'medium'
  form.estimation = 1
  form.dueDate = ''
  form.tags = ''
}

function handleSubmit() {
  if (!form.title.trim()) {
    return
  }

  taskStore.addTask({
    title: form.title.trim(),
    description: form.description.trim() || 'Быстрое добавление описания',
    status: props.status,
    priority: form.priority,
    estimation: form.estimation,
    dueDate: form.dueDate || undefined,
    tags: form.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
  })

  emit('submitted')
  reset()
}
</script>

<template>
  <form class="space-y-4 rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-4" @submit.prevent="handleSubmit">
    <div class="space-y-2">
      <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Заголовок</label>
      <input
        v-model="form.title"
        type="text"
        required
        placeholder="Например: Обзор интерактивного макета"
        class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
      />
    </div>

    <div class="space-y-2">
      <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Описание</label>
      <textarea
        v-model="form.description"
        rows="3"
        placeholder="Дополните сценарий, результаты или необходимые ресурсы"
        class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
      ></textarea>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Приоритет</label>
        <select
          v-model="form.priority"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        >
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Оценка Story Point</label>
        <input
          v-model.number="form.estimation"
          type="number"
          min="1"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Срок</label>
        <input
          v-model="form.dueDate"
          type="date"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">Теги</label>
        <input
          v-model="form.tags"
          type="text"
          placeholder="Через запятую, например: Design,API"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
    </div>

    <div class="flex justify-end gap-3">
      <button
        type="button"
        class="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-text-secondary hover:bg-white/5"
        @click="emit('cancel')"
      >
        Отмена
      </button>
      <button
        type="submit"
        class="rounded-xl bg-gradient-to-r from-brand to-brand-soft px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30"
      >
        Добавить задачу
      </button>
    </div>
  </form>
</template>

