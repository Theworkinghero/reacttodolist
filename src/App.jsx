import { useEffect, useMemo, useState } from 'react'
import './App.css'

const filters = ['All', 'Active', 'Completed']
const STORAGE_KEY = 'your-to-dos-tasks'

function App() {
 const [tasks, setTasks] = useState(() => {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch {
    return []
  }
})

const [text, setText] = useState('')
const [filter, setFilter] = useState('All')

// Save tasks whenever they change
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}, [tasks])

  const remaining = tasks.filter((task) => !task.completed).length
  const visibleTasks = useMemo(() => {
    if (filter === 'Active') return tasks.filter((task) => !task.completed)
    if (filter === 'Completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [filter, tasks])

  function addTask(event) {
    event.preventDefault()
    const title = text.trim()
    if (!title) return

    setTasks((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, title, completed: false },
    ])
    setText('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed))
  }

  return (
    <main className="page-shell">
      <section className="todo-app" aria-labelledby="page-title">
        <header className="app-header">
          <div className="brand-mark" aria-hidden="true"><img src='/image/bodyimage.png' alt="" /></div>
          <p className="eyebrow">A little more focused</p>
          <h1 id="page-title">Your to-dos</h1>
          <p className="subtitle">Make space for what matters today.</p>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <label className="sr-only" htmlFor="new-task">Add a task</label>
          <input
            id="new-task"
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="What needs to get done?"
            maxLength={120}
          />
          <button className="add-button" type="submit" disabled={!text.trim()}>
            <span aria-hidden="true">＋</span> Add task
          </button>
        </form>

        <div className="list-toolbar">
          <div className="filter-tabs" role="group" aria-label="Filter tasks">
            {filters.map((item) => (
              <button
                className={`filter-button${filter === item ? ' selected' : ''}`}
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="task-count">
            {remaining} {remaining === 1 ? 'task' : 'tasks'} left
          </span>
        </div>

        <div className="task-list" aria-live="polite">
          {visibleTasks.length > 0 ? (
            visibleTasks.map((task) => (
              <div className={`task-row${task.completed ? ' is-complete' : ''}`} key={task.id}>
                <button
                  className="check-button"
                  type="button"
                  aria-label={task.completed ? `Mark ${task.title} as active` : `Complete ${task.title}`}
                  aria-pressed={task.completed}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed && <span aria-hidden="true">✓</span>}
                </button>
                <span className="task-title">{task.title}</span>
                <button
                  className="delete-button"
                  type="button"
                  aria-label={`Delete ${task.title}`}
                  onClick={() => deleteTask(task.id)}
                >
                  ×
                </button>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">
                {tasks.length === 0 ? '✦' : filter === 'Completed' ? '○' : '✓'}
              </div>
              <p className="empty-title">
                {tasks.length === 0
                  ? 'A fresh start'
                  : filter === 'Completed'
                    ? 'Nothing completed just yet'
                    : 'You’re all caught up'}
              </p>
              <p className="empty-copy">
                {tasks.length === 0
                  ? 'Add your first task above and take it one step at a time.'
                  : filter === 'Completed'
                    ? 'Finished tasks will show up here.'
                    : 'Enjoy the breathing room, or add something new.'}
              </p>
            </div>
          )}
        </div>

        <footer className="app-footer">
          <span>Small steps add up.</span>
          {tasks.some((task) => task.completed) && (
            <button className="clear-button" type="button" onClick={clearCompleted}>
              Clear completed
            </button>
          )}
        </footer>
      </section>
      <p className="page-note">One thing at a time <span aria-hidden="true">✳</span></p>
    </main>
  )
}

export default App
