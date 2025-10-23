import { Routes, Route } from 'react-router-dom'
import AppLayout from './templates/AppLayout'
import TasksPage from './pages/TasksPage'
import AddTaskPage from './pages/AddTaskPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<TasksPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/add-task" element={<AddTaskPage />} />
      </Route>
    </Routes>
  )
}

export default App