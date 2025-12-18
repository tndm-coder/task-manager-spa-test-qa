import React, { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/tasks')
      if (!response.ok) throw new Error('Ошибка сети')
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Ошибка при загрузке тасков:', error)
    }
  }

  useEffect(() => {
    fetchTasks()
    const interval = setInterval(fetchTasks, 5000)
    return () => clearInterval(interval)
  }, [])

  const addTask = async (task) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      })
      if (!response.ok) throw new Error('Ошибка сети при добавлении')
      const newTask = await response.json()
      setTasks((prev) => [...prev, newTask])
    } catch (error) {
      console.error('Ошибка при добавлении таска:', error)
    }
  }

  const updateTask = async (updatedTask) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/tasks/${updatedTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask)
      })
      if (!response.ok) throw new Error('Ошибка сети при обновлении')
      const newTask = await response.json()
      setTasks((prev) => prev.map((t) => (t.id === newTask.id ? newTask : t)))
    } catch (error) {
      console.error('Ошибка при обновлении таска:', error)
    }
  }

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/tasks/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Ошибка сети при удалении')
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (error) {
      console.error('Ошибка при удалении таска:', error)
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    return task.status === filter
  })

  return (
    <div>
      <h1>Task Manager</h1>
      <TaskForm addTask={addTask} />
      <div style={{ marginBottom: '16px' }}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('in_progress')}>In Progress</button>
        <button onClick={() => setFilter('done')}>Done</button>
      </div>
      <TaskList tasks={filteredTasks} updateTask={updateTask} deleteTask={deleteTask} />
    </div>
  )
}

export default App


