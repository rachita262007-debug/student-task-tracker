
import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const cleanTitle = title.trim()
    const cleanSubject = subject.trim()

    if (!cleanTitle || !cleanSubject || !dueDate) {
      setError('Please fill in all fields correctly.')
      return
    }

    onAddTask({
      title: cleanTitle,
      subject: cleanSubject,
      dueDate,
      priority
    })

    // Clear the form after adding the task
    setTitle('')
    setSubject('')
    setDueDate('')
    setPriority('medium')
    setError('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        alignItems: 'center',
        marginBottom: '24px'
      }}
    >
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button type="submit">
        Add Task
      </button>

      {error && (
        <p style={{ color: 'red', width: '100%' }}>
          {error}
        </p>
      )}
    </form>
  )
}

export default TaskForm
