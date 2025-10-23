// export const saveTasks = (tasks) => {
//   localStorage.setItem('tasks', JSON.stringify(tasks))
// }

// export const loadTasks = () => {
//   try {
//     const tasks = localStorage.getItem('tasks')
//     return tasks ? JSON.parse(tasks) : []
//   } catch {
//     return []
//   }
// }

export const loadTasks = () => {
  const tasks = localStorage.getItem('tasks')
  return tasks ? JSON.parse(tasks) : []
}

export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}