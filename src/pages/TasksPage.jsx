import React from 'react'
import { Link } from 'react-router-dom'
import { useGetTasksQuery } from '../features/tasks/tasksApi'
import { TaskList } from '../components'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { saveTasks } from '../utils/localStorage'

const TasksPage = () => {
  const { data: tasks = [], isLoading } = useGetTasksQuery()

  if (isLoading) return <div className="loading">Loading...</div>

  const onDragEnd = (result) => {
    if (!result.destination) return
    
    const reorderedTasks = Array.from(tasks)
    const [removed] = reorderedTasks.splice(result.source.index, 1)
    reorderedTasks.splice(result.destination.index, 0, removed)
    
    // ✅ UPDATE RTK CACHE - STAYS IN NEW POSITION!
    dispatch(
      tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
        draft.length = 0  // Clear
        reorderedTasks.forEach(task => draft.push(task))  // New order
      })
    )
    
    // ✅ SAVE TO LOCAL STORAGE
    const localTasks = reorderedTasks.filter(task => task.id.startsWith('local_'))
    saveTasks(localTasks)
    
    console.log('✅ Reordered:', reorderedTasks.map(t => t.title))
  }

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
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="taskList">
            {(provided) => (
              <div 
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="task-list"
              >
                <TaskList tasks={tasks} />
                {provided.placeholder} // ✅ MUST HAVE FOR SMOOTH DRAG
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  )
}

export default TasksPage