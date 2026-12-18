
import { useEffect, useState } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import './App.css'

const API_URL = 'https://student-task-tracker-api-xjj8.onrender.com/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [editForm, setEditForm] = useState({
    title: '',
    subject: '',
    dueDate: '',
    priority: 'medium'
  })

  // Load tasks from MongoDB when the app opens
  useEffect(() => {
    async function loadTasks() {
      try {
        setLoading(true)
        const response = await axios.get(API_URL)
        setTasks(response.data)
        setError('')
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load tasks. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  // Add a new task
  async function addTask(taskData) {
    try {
      const response = await axios.post(API_URL, taskData)
      setTasks((previousTasks) => [response.data, ...previousTasks])
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add task.')
    }
  }

  // Mark a task as completed or pending
  async function toggleTask(id, completed) {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        completed: !completed
      })

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id ? response.data : task
        )
      )

      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update task status.')
    }
  }

  // Delete a task
  async function deleteTask(id) {
    try {
      await axios.delete(`${API_URL}/${id}`)

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      )

      if (editingId === id) {
        cancelEdit()
      }

      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete task.')
    }
  }

  // Start editing a task
  function startEdit(task) {
    setEditingId(task._id)

    setEditForm({
      title: task.title,
      subject: task.subject,
      dueDate: task.dueDate,
      priority: task.priority
    })
  }

  // Cancel editing
  function cancelEdit() {
    setEditingId(null)

    setEditForm({
      title: '',
      subject: '',
      dueDate: '',
      priority: 'medium'
    })
  }

  // Update edit form fields
  function handleEditChange(event) {
    const { name, value } = event.target

    setEditForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }))
  }

  // Save edited task
  async function saveEdit(id) {
    if (
      !editForm.title.trim() ||
      !editForm.subject.trim() ||
      !editForm.dueDate
    ) {
      setError('Please fill in all required fields.')
      return
    }

    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        ...editForm,
        title: editForm.title.trim(),
        subject: editForm.subject.trim()
      })

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id ? response.data : task
        )
      )

      cancelEdit()
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save changes.')
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Task Tracker</h1>
        <p>Stay organised. Manage your studies. Meet your deadlines.</p>
      </header>

      <main className="main-content">
        <section className="task-summary">
          <div className="summary-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="summary-card">
            <h3>Pending</h3>
            <p>{pendingCount}</p>
          </div>

          <div className="summary-card">
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>
        </section>

        <section className="add-task-section">
          <h2>Add a New Task</h2>
          <TaskForm onAddTask={addTask} />
        </section>

        <section className="tasks-section">
          <h2>My Tasks</h2>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <article
                  className={`task-card ${task.completed ? 'completed' : ''}`}
                  key={task._id}
                >
                  {editingId === task._id ? (
                    <div className="edit-form">
                      <input
                        type="text"
                        name="title"
                        value={editForm.title}
                        onChange={handleEditChange}
                        placeholder="Task title"
                      />

                      <input
                        type="text"
                        name="subject"
                        value={editForm.subject}
                        onChange={handleEditChange}
                        placeholder="Subject"
                      />

                      <input
                        type="date"
                        name="dueDate"
                        value={editForm.dueDate}
                        onChange={handleEditChange}
                      />

                      <select
                        name="priority"
                        value={editForm.priority}
                        onChange={handleEditChange}
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>

                      <div className="task-actions">
                        <button onClick={() => saveEdit(task._id)}>
                          Save
                        </button>

                        <button onClick={cancelEdit}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="task-details">
                        <h3>{task.title}</h3>
                        <p>Subject: {task.subject}</p>
                        <p>Due Date: {task.dueDate}</p>
                        <p>
                          Priority:{' '}
                          {task.priority.charAt(0).toUpperCase() +
                            task.priority.slice(1)}
                        </p>
                        <p>
                          Status: {task.completed ? 'Completed' : 'Pending'}
                        </p>
                      </div>

                      <div className="task-actions">
                        <button
                          onClick={() =>
                            toggleTask(task._id, task.completed)
                          }
                        >
                          {task.completed
                            ? 'Mark Pending'
                            : 'Mark Complete'}
                        </button>

                        <button onClick={() => startEdit(task)}>
                          Edit
                        </button>

                        <button onClick={() => deleteTask(task._id)}>
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
