<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import TaskBoard from './components/TaskBoard.vue'

const highlights = [
  {
    title: 'Перетаскивание',
    description: 'Кастомные хуки для управления перетаскиванием задач и колонок, упрощение сложной логики взаимодействия.',
  },
  {
    title: 'Управление состоянием',
    description: 'Pinia + двойная запись в локальное хранилище, встроенные шаблоны задач и метрики в реальном времени.',
  },
  {
    title: 'Система тем',
    description: 'CSS-переменные + светлая/темная тема на Tailwind, переиспользование между компонентами.',
  },
  {
    title: 'Оптимизация производительности',
    description: 'Динамическое разбиение на чанки Vite, загрузка по требованию, более легкий рендеринг первого экрана.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_transparent)]">
    <div class="mx-auto max-w-6xl space-y-10 px-4 py-10 lg:py-16">
      <AppHeader />
      <TaskBoard />

      <section class="rounded-3xl border border-white/5 bg-surface/60 p-8 shadow-inner">
        <p class="section-heading">Технические особенности</p>
        <div class="mt-6 grid gap-4 md:grid-cols-2">
          <article
            v-for="item in highlights"
            :key="item.title"
            class="rounded-2xl border border-white/5 bg-surface-elevated/70 p-5 text-sm text-text-secondary transition hover:border-brand/60 hover:text-text"
          >
            <p class="text-base font-semibold text-text">{{ item.title }}</p>
            <p class="mt-2 leading-relaxed">
              {{ item.description }}
            </p>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>
