import React, { useState } from 'react'
import './TaskForm.css'

function TaskForm({ addTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title) return

    addTask({
      id: Date.now(),
      title,
      description,
      status: 'pending'
    })

    setTitle('')
    setDescription('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="task-textarea"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="task-button" type="submit">Add Task</button>
    </form>
  )
}

export default TaskForm
