import { useState, type FormEvent, type ChangeEvent } from 'react'

export default function TodoInsert({ onAdd }: { onAdd: (text: string) => void }) {
  const [value, setValue] = useState('')

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = value.trim()
    if (!text) return
    onAdd(text)
    setValue('')
  }

  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="할 일을 입력하세요"
        value={value}
        onChange={onChange}
        aria-label="새 할 일"
      />
      <button type="submit">추가</button>
    </form>
  )
}
