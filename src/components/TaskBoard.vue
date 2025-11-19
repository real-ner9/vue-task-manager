<script setup lang="ts">
import { storeToRefs } from 'pinia'
import TaskColumn from './TaskColumn.vue'
import { useTaskStore } from '@/stores/taskStore'
import { useDragAndDrop } from '@/hooks/useDragAndDrop'
import type { TaskStatus } from '@/types/task'

const taskStore = useTaskStore()
const { columns, listByStatus } = storeToRefs(taskStore)

const drag = useDragAndDrop()

function onColumnDragStart(columnId: TaskStatus, event: DragEvent) {
  drag.dragStart(
    {
      kind: 'column',
      columnId,
    },
    event
  )
}

function onColumnDragOver(event: DragEvent) {
  drag.dragOver(['column'], event)
}

function onColumnDragEnd() {
  drag.dragEnd()
}

function onColumnDrop(targetId: TaskStatus, event: DragEvent) {
  drag.drop(['column'], event, (payload) => {
    if (!payload.columnId || payload.columnId === targetId) return
    taskStore.reorderStatuses(payload.columnId, targetId)
  })
}
</script>

<template>
  <section class="mt-8 space-y-6">
    <div class="flex items-center justify-between">
      <p class="section-heading">Канбан задач</p>
      <p class="text-xs text-text-secondary">Перетащите задачу, чтобы изменить статус / приоритет</p>
    </div>

    <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="column in columns"
        :key="column.id"
        class="h-full"
        draggable="true"
        @dragstart="(event) => onColumnDragStart(column.id, event)"
        @dragover.prevent="onColumnDragOver"
        @dragend="onColumnDragEnd"
        @drop="(event) => onColumnDrop(column.id, event)"
      >
        <TaskColumn :column="column" :tasks="listByStatus[column.id]" />
      </div>
    </div>
  </section>
</template>

