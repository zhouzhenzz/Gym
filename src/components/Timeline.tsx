import { useState, useRef, useCallback } from 'react'
import './Timeline.css'

interface Task {
  id: string
  time: number
  name: string
}

interface TimelineProps {
  onConfirm?: (tasks: Task[]) => void
}

const START_HOUR = 8
const END_HOUR = 22
const SLOT_HEIGHT = 40

function formatTime(t: number): string {
  const h = Math.floor(t)
  const m = t % 1 === 0 ? '00' : '30'
  return `${h}:${m}`
}

function snap(time: number): number {
  return Math.round(time * 2) / 2
}

export default function Timeline({ onConfirm }: TimelineProps) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', time: 8, name: 'Workout' },
    { id: 't2', time: 10, name: 'PT Session' },
    { id: 't3', time: 14, name: 'Nutrition' },
  ])
  const [newTask, setNewTask] = useState('')
  const [dragOverTrash, setDragOverTrash] = useState(false)

  /* ---- touch 拖拽状态 ---- */
  const [touchDragId, setTouchDragId] = useState<string | null>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const slots = useMemoSlots()

  const addTask = () => {
    if (!newTask.trim()) return
    setTasks(prev => [...prev, { id: 't' + Date.now(), time: 9, name: newTask.trim() }])
    setNewTask('')
    inputRef.current?.focus()
  }

  const moveTask = useCallback((id: string, newTime: number) => {
    setTasks(prev => {
      const updated = prev.map(t => (t.id === id ? { ...t, time: snap(newTime) } : t))
      return updated.sort((a, b) => a.time - b.time)
    })
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  /* ========== Desktop: HTML5 Drag ========== */
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleSlotDrop = (e: React.DragEvent, slotTime: number) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    if (id) moveTask(id, snap(slotTime))
  }

  const handleTrashDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOverTrash(true)
  }

  const handleTrashDragLeave = () => setDragOverTrash(false)

  const handleTrashDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOverTrash(false)
    const id = e.dataTransfer.getData('text/plain')
    if (id) deleteTask(id)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addTask()
  }

  /* ========== Mobile: Touch Drag ========== */
  const handleTouchStart = (e: React.TouchEvent, taskId: string, _taskTime: number) => {
    setTouchDragId(taskId)
    e.stopPropagation()
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchDragId || !bodyRef.current) return
    e.preventDefault()
    const touch = e.touches[0]
    const rect = bodyRef.current.getBoundingClientRect()
    const relativeY = touch.clientY - rect.top - 16
    const snappedTime = snap(START_HOUR + relativeY / (SLOT_HEIGHT * 2))
    const clampedTime = Math.max(START_HOUR, Math.min(END_HOUR, snappedTime))

    setTasks(prev =>
      prev.map(t => (t.id === touchDragId ? { ...t, time: clampedTime } : t)).sort((a, b) => a.time - b.time)
    )
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchDragId) return

    // 检测是否在删除区
    const touch = e.changedTouches[0]
    const trashEl = document.querySelector('.timeline-trash')
    if (trashEl) {
      const trashRect = trashEl.getBoundingClientRect()
      if (
        touch.clientY >= trashRect.top &&
        touch.clientY <= trashRect.bottom &&
        touch.clientX >= trashRect.left &&
        touch.clientX <= trashRect.right
      ) {
        setTasks(prev => prev.filter(t => t.id !== touchDragId))
      }
    }

    // 最终排序
    setTasks(prev => [...prev].sort((a, b) => a.time - b.time))
    setTouchDragId(null)
  }

  return (
    <div className="timeline-container">
      {/* ---- Header ---- */}
      <div className="timeline-header">
        <button className="timeline-back-btn">&lsaquo;</button>
        <div className="timeline-header-center">
          <div className="timeline-title">Timeline</div>
          <div className="timeline-sub">30min auto-snap</div>
        </div>
        <button className="timeline-confirm-btn" onClick={() => onConfirm?.(tasks)}>
          Confirm
        </button>
      </div>

      {/* ---- Input ---- */}
      <div className="timeline-input-area">
        <input
          ref={inputRef}
          className="timeline-input"
          placeholder="Add task..."
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="timeline-add-btn" onClick={addTask}>Add</button>
      </div>

      {/* ---- Timeline Slots ---- */}
      <div
        className="timeline-body"
        ref={bodyRef}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {slots.map(slot => (
          <div
            key={slot.time}
            className="timeline-slot"
            onDragOver={e => e.preventDefault()}
            onDrop={e => handleSlotDrop(e, slot.time)}
          >
            <span className="timeline-slot-time">{formatTime(slot.time)}</span>
          </div>
        ))}

        {tasks.map(task => {
          const offsetTop = ((task.time - START_HOUR) * SLOT_HEIGHT * 2) + 16 + 2
          const isTouchDragging = touchDragId === task.id
          return (
            <div
              key={task.id}
              className={`timeline-task${isTouchDragging ? ' timeline-task--dragging' : ''}`}
              style={{
                top: offsetTop,
                touchAction: 'none',
              }}
              draggable
              onDragStart={e => handleDragStart(e, task.id)}
              onTouchStart={e => handleTouchStart(e, task.id, task.time)}
            >
              {task.name} &bull; {formatTime(task.time)}
            </div>
          )
        })}
      </div>

      {/* ---- Trash Zone ---- */}
      <div
        className={`timeline-trash${dragOverTrash ? ' active' : ''}`}
        onDragOver={handleTrashDragOver}
        onDragLeave={handleTrashDragLeave}
        onDrop={handleTrashDrop}
      >
        Drag here to delete
      </div>
    </div>
  )
}

function useMemoSlots() {
  const result: { time: number }[] = []
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    for (let m = 0; m < 60; m += 30) {
      result.push({ time: h + m / 60 })
    }
  }
  return result
}
