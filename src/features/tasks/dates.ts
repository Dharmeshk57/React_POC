// Local calendar date as yyyy-mm-dd. toISOString() would use UTC and can show yesterday.
export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// A task is overdue when it has a due date in the past and is not completed.
// yyyy-mm-dd sorts correctly as plain text, so no date parsing is needed.
export function isOverdue(dueDate: string | undefined, done: boolean): boolean {
  return !done && dueDate !== undefined && dueDate < todayIso();
}
