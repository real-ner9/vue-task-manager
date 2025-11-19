<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Task, TaskColumnMeta } from '@/types/task'
import CreateTaskForm from './forms/CreateTaskForm.vue'
import TaskCard from './TaskCard.vue'
import { useTaskStore } from '@/stores/taskStore'
import { useDragAndDrop } from '@/hooks/useDragAndDrop'

const props = defineProps<{
  column: TaskColumnMeta
  tasks: Task[]
}>()

const taskStore = useTaskStore()
const showForm = ref(false)
const drag = useDragAndDrop()

const isTaskDragging = computed(() => drag.dragState.value?.kind === 'task')

function handleDrop(payload: { taskId?: string }, targetIndex?: number) {
  if (!payload.taskId) return
  taskStore.moveTask(payload.taskId, props.column.id, targetIndex)
}

function onColumnDragOver(event: DragEvent) {
  drag.dragOver(['task'], event)
}

function onColumnDrop(event: DragEvent) {
  drag.drop(['task'], event, (payload) => handleDrop(payload))
}

function onCardDragOver(event: DragEvent) {
  drag.dragOver(['task'], event)
}

function onCardDrop(index: number, event: DragEvent) {
  drag.drop(['task'], event, (payload) => handleDrop(payload, index))
}

function onTaskDragStart(task: Task, event: DragEvent) {
  drag.dragStart(
    {
      kind: 'task',
      taskId: task.id,
      fromStatus: task.status,
    },
    event
  )
}

function onTaskDragEnd() {
  drag.dragEnd()
}
</script>

<template>
  <section
    class="flex h-full flex-col gap-4 rounded-3xl border border-white/5 bg-surface/60 p-4 shadow-inner transition"
    :class="{
      'ring-2 ring-brand/50': isTaskDragging,
    }"
  >
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-text">{{ column.title }}</p>
        <p class="text-xs text-text-secondary">{{ column.subtitle }}</p>
      </div>
      <span class="rounded-full bg-surface-muted/60 px-2 py-0.5 text-xs font-semibold text-text-secondary">
        {{ tasks.length }}
      </span>
    </div>

    <div class="space-y-3">
      <button
        type="button"
        class="w-full rounded-2xl border border-dashed border-white/15 px-3 py-2 text-left text-sm text-text-secondary transition hover:border-brand hover:text-brand"
        @click="showForm = !showForm"
      >
        {{ showForm ? 'Свернуть' : 'Быстро создать задачу' }}
      </button>

      <Transition name="fade">
        <CreateTaskForm v-if="showForm" :status="column.id" @cancel="showForm = false" @submitted="showForm = false" />
      </Transition>
    </div>

    <div
      class="scrollbar-muted flex-1 space-y-3 overflow-y-auto pt-2"
      draggable="false"
      @dragover="onColumnDragOver"
      @drop="onColumnDrop"
    >
      <div
        v-for="(task, index) in tasks"
        :key="task.id"
        class="cursor-grab active:cursor-grabbing"
        draggable="true"
        @dragstart="(event) => onTaskDragStart(task, event)"
        @dragend="onTaskDragEnd"
        @dragover.stop="onCardDragOver"
        @drop.stop="(event) => onCardDrop(index, event)"
      >
        <TaskCard :task="task" />
      </div>
      <p v-if="!tasks.length" class="rounded-2xl border border-dashed border-white/10 p-4 text-center text-sm text-text-secondary">
        Нет задач, нажмите кнопку выше, чтобы начать создание
      </p>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

