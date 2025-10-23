import React from 'react'
import { Link } from 'react-router-dom'
import { useGetTasksQuery } from '../features/tasks/tasksApi'
import { TaskList } from '../components'

const TasksPage = () => {
  const { data: tasks = [], isLoading } = useGetTasksQuery()

  if (isLoading) return <div className="loading">Loading...</div>

  return (
    <div>
      <header className="header">
        <div className="header-content">
                  <div >
        <h2 className="page-title">All Tasks ({tasks.length})</h2>
      </div>
          <Link to="/add-task">
            <button className="btn btn--primary">Add New Task</button>
          </Link>
        </div>
      </header>


      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <Link to="/add-task">
            <button className="btn btn--primary">Create your first task</button>
          </Link>
        </div>
      ) : (
        <div className="task-list">
          <TaskList tasks={tasks} />
        </div>
      )}
    </div>
  )
}

export default TasksPage