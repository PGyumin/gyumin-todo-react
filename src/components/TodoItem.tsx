import type { Todo } from '../types'

export default function TodoItem({ todo, onToggle, onRemove }: {
  todo: Todo,
  onToggle: (id: number) => void,
  onRemove: (id: number) => void
}) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`${todo.text} 완료 토글`}
      />
      <span className={`text ${todo.done ? 'done' : ''}`}>{todo.text}</span>
      <span className="x" onClick={() => onRemove(todo.id)} role="button" aria-label="삭제">✕</span>
    </li>
  )
}
