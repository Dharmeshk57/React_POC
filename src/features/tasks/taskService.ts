import { apiClient } from '../../lib/apiClient';
import type { NewTask, Task, TaskStatus } from './types';

// The service layer: the only code that knows URLs and HTTP verbs.
// Components call these functions and never touch Axios, like a typed repository in .NET.
// The generic in get<Task[]> types response.data. It is a promise to the compiler,
// not a runtime check: the server could still send something else.

const resource = '/tasks';

export async function getTasks(signal?: AbortSignal): Promise<Task[]> {
  // `signal` lets the caller cancel the request (for example, when the page unmounts)
  const { data } = await apiClient.get<Task[]>(resource, { signal });
  return data;
}

export async function createTask(input: NewTask): Promise<Task> {
  // No id in the request: the server creates it (JSON Server ignores a client id anyway).
  // The response is the saved record, with its new id, so callers must use the return value.
  const body: Omit<Task, 'id'> = { ...input, status: 'Pending' };
  const { data } = await apiClient.post<Task>(resource, body);
  return data;
}

// PUT replaces the whole record. JSON.stringify drops undefined properties, so a PATCH
// with { dueDate: undefined } would leave the old date in place. PUT clears it.
export async function replaceTask(task: Task): Promise<Task> {
  const { data } = await apiClient.put<Task>(`${resource}/${task.id}`, task);
  return data;
}

// PATCH changes only the fields sent. A good fit for a single-field change.
export async function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  const { data } = await apiClient.patch<Task>(`${resource}/${id}`, { status });
  return data;
}

export async function deleteTask(id: string): Promise<void> {
  await apiClient.delete(`${resource}/${id}`);
}
