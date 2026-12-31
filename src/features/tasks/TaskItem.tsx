import { useState } from 'react';
import { Link } from 'react-router';
import TaskForm from './TaskForm';
import { isOverdue } from './dates';
import { STATUSES, type NewTask, type Task, type TaskPriority, type TaskStatus } from './types';

interface TaskItemProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => Promise<boolean>;
  onUpdate: (id: string, input: NewTask) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

// Record forces a colour for every priority; a missing one is a compile error
const badge: Record<TaskPriority, string> = {
  Low: 'text-bg-secondary',
  Medium: 'text-bg-warning',
  High: 'text-bg-danger',
};

export default function TaskItem({ task, onStatusChange, onUpdate, onDelete }: TaskItemProps) {
  // Local UI state: only this row needs to know it is being edited
  const [editing, setEditing] = useState(false);

  // Early return: the same row, but rendered as a form
  if (editing) {
    return (
      <li className="list-group-item">
        <TaskForm
          className="mb-0"
          defaultValues={{ title: task.title, priority: task.priority, dueDate: task.dueDate ?? '' }}
          submitLabel="Save"
          onSubmit={async (input) => {
            const saved = await onUpdate(task.id, input);
            if (saved) setEditing(false); // stay in edit mode so the user can retry
            return saved;
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  const done = task.status === 'Completed'; // derived values, not state
  const overdue = isOverdue(task.dueDate, done);

  return (
    <li className="list-group-item d-flex align-items-center gap-2">
      <span className={`flex-grow-1 ${done ? 'text-decoration-line-through text-muted' : ''}`}>
        {/* <Link> changes the URL without a full page reload */}
        <Link to={`/tasks/${task.id}`} className="text-reset">
          {task.title}
        </Link>
        {task.dueDate && (
          <small className={`d-block ${overdue ? 'text-danger' : 'text-muted'}`}>
            Due {task.dueDate}
            {overdue && ' (overdue)'}
          </small>
        )}
      </span>
      <span className={`badge ${badge[task.priority]}`}>{task.priority}</span>
      <select
        className="form-select form-select-sm w-auto"
        aria-label={`Status of ${task.title}`}
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
      >
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditing(true)}>
        Edit
      </button>
      <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}
