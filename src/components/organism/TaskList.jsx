import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setFilter, setSort } from '../../features/tasks/tasksSlice'
import TaskItem from './TaskItem'

const TaskList = React.memo(({ tasks = [] }) => {
  const { filter, sort } = useSelector(state => state.tasks)
  const dispatch = useDispatch()

  const filteredTasks = React.useMemo(() => {
    let result = [...tasks]
    
    // Filter
    if (filter !== 'all') {
      result = result.filter(task => 
        task.completed === (filter === 'completed')
      )
    }
    
    // Sort
    return result.sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'date') return b.id - a.id
      return 0
    })
  }, [tasks, filter, sort])

  return (
    <div className="task-list">
      <div className="list-controls">
        <select 
          className="filter-select"
          value={filter} 
          onChange={(e) => dispatch(setFilter(e.target.value))}
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        
        <select 
          value={sort} 
          onChange={(e) => dispatch(setSort(e.target.value))}
        >
          <option value="title">Sort: Title</option>
          <option value="date">Sort: Date</option>
        </select>
      </div>
      
      <div className="tasks-grid">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, index) => ( 
            <TaskItem key={task.id} task={task} index={index}/>
          ))
        ) : (
          <p>No tasks found</p>
        )}
      </div>
    </div>
  )
})

TaskList.displayName = 'TaskList'
export default TaskList