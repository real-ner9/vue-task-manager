import { readonly, ref } from 'vue'
import type { DragContext } from '@/types/task'

type DropCallback = (payload: DragContext, event: DragEvent) => void
type AcceptableKind = DragContext['kind'][]

const dragState = ref<DragContext | null>(null)

function parsePayload(event?: DragEvent): DragContext | null {
  if (!event?.dataTransfer) {
    return dragState.value
  }

  const raw = event.dataTransfer.getData('application/json') || event.dataTransfer.getData('text/plain')
  if (!raw) {
    return dragState.value
  }

  try {
    return JSON.parse(raw) as DragContext
  } catch {
    return dragState.value
  }
}

export function useDragAndDrop() {
  function dragStart(payload: DragContext, event: DragEvent) {
    dragState.value = payload
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('application/json', JSON.stringify(payload))
    }
  }

  function dragOver(accepts: AcceptableKind, event: DragEvent) {
    const payload = parsePayload(event)
    if (!payload || !accepts.includes(payload.kind)) {
      return
    }

    event.preventDefault()
    event.dataTransfer && (event.dataTransfer.dropEffect = 'move')
  }

  function drop(accepts: AcceptableKind, event: DragEvent, callback: DropCallback) {
    const payload = parsePayload(event)
    if (!payload || !accepts.includes(payload.kind)) {
      return
    }

    event.preventDefault()
    callback(payload, event)
    dragState.value = null
  }

  function dragEnd() {
    dragState.value = null
  }

  return {
    dragState: readonly(dragState),
    dragStart,
    dragOver,
    drop,
    dragEnd,
  }
}

