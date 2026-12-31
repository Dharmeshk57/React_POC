import TaskForm from './TaskForm';
import TaskList from './TaskList';
import { useTasks } from './useTasks';

// Index route for /tasks. The state now comes from the layout route through useTasks().
export default function TasksPage() {
  const { tasks, createTask, changeStatus, updateTask, deleteTask } = useTasks();

  const openCount = tasks.filter((t) => t.status !== 'Completed').length;

  return (
    <>
      <h1 className="h3">Tasks</h1>
      <p className="text-muted">{openCount} open of {tasks.length}</p>
      <TaskForm submitLabel="Add task" onSubmit={createTask} />
      <TaskList
        tasks={tasks}
        onStatusChange={changeStatus}
        onUpdate={updateTask}
        onDelete={deleteTask}
      />
    </>
  );
}
