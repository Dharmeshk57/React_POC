// `as const` makes the array literal readonly and keeps its exact values,
// so the union type below is derived from the array (one source of truth).
// Zod's z.enum also needs this readonly tuple form.
export const STATUSES = ['Pending', 'In Progress', 'Completed'] as const;
export const PRIORITIES = ['Low', 'Medium', 'High'] as const;

// (typeof X)[number] reads "the union of every element of the array X"
export type TaskStatus = (typeof STATUSES)[number];
export type TaskPriority = (typeof PRIORITIES)[number];

// Interface: the shape of a task, similar to a DTO
export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string; // optional property, ISO format yyyy-mm-dd
}

// Utility type: a Task without the fields the app assigns itself
export type NewTask = Omit<Task, 'id' | 'status'>;
