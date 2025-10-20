export const getTimeAgo = (timestamp) => {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)

  if (minutes === 0) return 'Just now'
  if (minutes === 1) return '1 min ago'
  return `${minutes} mins ago`
}

export const getUrgencyClass = (timestamp) => {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  
  if (minutes < 5) return 'task-item-normal'
  if (minutes < 10) return 'task-item-warning'
  return 'task-item-urgent'
}

export const sortTasksByUrgency = (tasks) => {
  return tasks.slice().sort((a, b) => {
    const urgencyA = getUrgencyClass(a.timestamp)
    const urgencyB = getUrgencyClass(b.timestamp)
    
    // Define urgency priority (lower number = more urgent)
    const priority = {
      'task-item-urgent': 1,
      'task-item-warning': 2,
      'task-item-normal': 3
    }
    
    return priority[urgencyA] - priority[urgencyB]
  })
}

export const saveToLocalStorage = (tasksToSave) => {
  localStorage.setItem('serverHelperTasks', JSON.stringify(tasksToSave))
}




