export type TaskStatus = 'backlog' | 'planning' | 'in_progress' | 'review' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  estimation: number
  dueDate?: string
  tags: string[]
  createdAt: string
  comments: number
  attachments: number
}

export interface TaskColumnMeta {
  id: TaskStatus
  title: string
  subtitle: string
  accent: string
}

export interface TaskBoardState {
  tasks: Record<TaskStatus, Task[]>
  statuses: TaskStatus[]
}

export type DragKind = 'task' | 'column'

export interface DragContext {
  kind: DragKind
  taskId?: string
  fromStatus?: TaskStatus
  columnId?: TaskStatus
}

export const STATUS_METADATA: TaskColumnMeta[] = [
  {
    id: 'backlog',
    title: 'Бэклог',
    subtitle: 'Требования на оценку',
    accent: 'accent.blue',
  },
  {
    id: 'planning',
    title: 'В планировании',
    subtitle: 'Разбор требований и планирование',
    accent: 'accent.amber',
  },
  {
    id: 'in_progress',
    title: 'В разработке',
    subtitle: 'Задачи в работе',
    accent: 'accent.violet',
  },
  {
    id: 'review',
    title: 'На проверке',
    subtitle: 'Ожидание приемки/Review',
    accent: 'accent.rose',
  },
  {
    id: 'done',
    title: 'Завершено',
    subtitle: 'Завершенные результаты',
    accent: 'accent.emerald',
  },
]

export const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const PRIORITY_COLOR: Record<TaskPriority, string> = {
  low: 'bg-emerald-500/15 text-emerald-500',
  medium: 'bg-amber-500/20 text-amber-500',
  high: 'bg-rose-500/15 text-rose-500',
}

