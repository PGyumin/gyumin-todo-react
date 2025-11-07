import type { Todo } from '../types'

export default function TodoItem({ todo, onToggle, onRemove }: {
  todo: Todo,
  onToggle: (id: number) => void,
  onRemove: (id: number) => void
}) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className={todo.done ? 'done' : ''}>{todo.text}</span>
      </label>
      <button onClick={() => onRemove(todo.id)}>✕</button>
    </li>
  )
}
