import React, { useState, useEffect } from 'react'
import './TaskItem.css'

function TaskItem({ task, updateTask, deleteTask }) {
  const [isRemoving, setIsRemoving] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [currentStatus, setCurrentStatus] = useState(task.status)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const statusLabels = {
    pending: '🕒 Pending',
    in_progress: '⚡ In Progress',
    done: '✅ Done'
  }

  const changeStatus = () => {
    setIsFlipping(true)
    const nextStatus =
      currentStatus === 'pending'
        ? 'in_progress'
        : currentStatus === 'in_progress'
        ? 'done'
        : 'pending'

    setCurrentStatus(nextStatus)
    updateTask({ ...task, status: nextStatus })

    setTimeout(() => setIsFlipping(false), 300)
  }

  const handleDelete = () => {
    setIsRemoving(true)
    setTimeout(() => deleteTask(task.id), 300)
  }

  return (
    <div
      className={`task-item ${isMounted ? 'fade-in' : ''} ${isRemoving ? 'removing' : ''}`}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p className={`status ${isFlipping ? 'flip' : ''}`}>{statusLabels[currentStatus]}</p>
      <button onClick={changeStatus}>Change Status</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default TaskItem
