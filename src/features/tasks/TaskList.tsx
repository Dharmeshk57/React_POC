import TaskItem from './TaskItem';
import type { NewTask, Task, TaskStatus } from './types';

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (id: string, status: TaskStatus) => Promise<boolean>;
  onUpdate: (id: string, input: NewTask) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export default function TaskList({ tasks, onStatusChange, onUpdate, onDelete }: TaskListProps) {
  // Conditional rendering with an early return
  if (tasks.length === 0) {
    return <p className="text-muted">No tasks yet. Add your first one above.</p>;
  }

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        // key identifies this row across renders
        <TaskItem
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
