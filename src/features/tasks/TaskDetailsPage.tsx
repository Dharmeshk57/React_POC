import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import TaskForm from './TaskForm';
import { isOverdue } from './dates';
import { STATUSES, type TaskStatus } from './types';
import { useTasks } from './useTasks';

// Dynamic route: /tasks/:taskId. The ':taskId' segment arrives as a string from the URL.
export default function TaskDetailsPage() {
  const { taskId } = useParams(); // string | undefined: the URL may not contain it
  const { tasks, changeStatus, updateTask, deleteTask } = useTasks();
  const navigate = useNavigate(); // lets an event handler move the user to another route
  const [editing, setEditing] = useState(false);

  // The URL is user input, so the task may not exist (deleted, or a typed-in id)
  const task = tasks.find((t) => t.id === taskId);
  if (!task) {
    return (
      <div className="alert alert-warning">
        Task not found. <Link to="/tasks">Back to tasks</Link>
      </div>
    );
  }

  if (editing) {
    return (
      <>
        <h1 className="h3">Edit task</h1>
        <TaskForm
          className="mb-0"
          defaultValues={{ title: task.title, priority: task.priority, dueDate: task.dueDate ?? '' }}
          submitLabel="Save"
          onSubmit={async (input) => {
            const saved = await updateTask(task.id, input);
            if (saved) setEditing(false); // stay in edit mode so the user can retry
            return saved;
          }}
          onCancel={() => setEditing(false)}
        />
      </>
    );
  }

  const done = task.status === 'Completed';
  const overdue = isOverdue(task.dueDate, done);

  return (
    <>
      <Link to="/tasks" className="small">← Back to tasks</Link>
      <h1 className="h3 mt-2">{task.title}</h1>
      <dl className="row">
        <dt className="col-sm-3">Priority</dt>
        <dd className="col-sm-9">{task.priority}</dd>

        <dt className="col-sm-3">Status</dt>
        <dd className="col-sm-9">
          <select
            className="form-select form-select-sm w-auto"
            aria-label="Status"
            value={task.status}
            onChange={(e) => changeStatus(task.id, e.target.value as TaskStatus)}
          >
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </dd>

        <dt className="col-sm-3">Due date</dt>
        <dd className={`col-sm-9 ${overdue ? 'text-danger' : ''}`}>
          {task.dueDate ? `${task.dueDate}${overdue ? ' (overdue)' : ''}` : 'No due date'}
        </dd>
      </dl>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-secondary" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button
          className="btn btn-outline-danger"
          onClick={async () => {
            const deleted = await deleteTask(task.id);
            // Leave only when the server confirmed; on failure the banner explains why
            if (deleted) navigate('/tasks');
          }}
        >
          Delete
        </button>
      </div>
    </>
  );
}
