import { useOutletContext } from 'react-router';
import type { NewTask, Task, TaskStatus } from './types';

// Everything the task pages can read or change. The layout route provides it.
// Each action talks to the API and resolves to true on success, false on failure,
// so a form can keep the user's input when a save fails.
export interface TasksContextValue {
  tasks: Task[];
  createTask: (input: NewTask) => Promise<boolean>;
  updateTask: (id: string, input: NewTask) => Promise<boolean>;
  changeStatus: (id: string, status: TaskStatus) => Promise<boolean>;
  deleteTask: (id: string) => Promise<boolean>;
}

// Child routes read the value the parent passed to <Outlet context={...} />.
// The generic argument gives the value its type, so no `any` is needed.
export function useTasks(): TasksContextValue {
  return useOutletContext<TasksContextValue>();
}
