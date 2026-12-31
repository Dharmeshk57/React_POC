import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import { getErrorMessage, isCancelled } from '../../lib/apiError';
import * as taskApi from './taskService';
import type { NewTask, Task, TaskStatus } from './types';
import type { TasksContextValue } from './useTasks';

// A layout route that loads the tasks once and shares them with the list and details pages.
// Navigating between /tasks and /tasks/:id keeps this component mounted, so no reload happens.
export default function TasksLayout() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0); // bump to fetch again (Retry button)

  // useEffect runs after React paints, which is the right time to start a side effect
  // such as an HTTP request. Lesson 5 covers effects in depth.
  useEffect(() => {
    // AbortController cancels the request if the component unmounts or the effect re-runs.
    // In development, StrictMode runs effects twice on purpose; the first request is cancelled.
    // No setState here before the request: loading already starts as true, and
    // retry() resets it in the click handler. setState inside an effect body costs an extra render.
    const controller = new AbortController();

    taskApi
      .getTasks(controller.signal)
      .then(setTasks)
      .catch((error: unknown) => {
        if (!isCancelled(error)) setLoadError(getErrorMessage(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Cleanup: React calls this before the next run and on unmount
    return () => controller.abort();
  }, [reloadCount]); // re-run only when reloadCount changes

  // State changes belong in the event that caused them, not in the effect
  const retry = () => {
    setLoading(true);
    setLoadError(null);
    setReloadCount((n) => n + 1);
  };

  // Runs one API action. Any failure becomes a message in the banner, and the
  // caller gets true or false instead of an exception.
  const attempt = async (action: () => Promise<void>): Promise<boolean> => {
    setActionError(null);
    try {
      await action();
      return true;
    } catch (error) {
      setActionError(getErrorMessage(error));
      return false;
    }
  };

  // Pessimistic updates: the screen changes only after the server confirms,
  // and it uses the record the server returned.
  const createTask = (input: NewTask) =>
    attempt(async () => {
      const created = await taskApi.createTask(input);
      setTasks((current) => [...current, created]);
    });

  const updateTask = (id: string, input: NewTask) =>
    attempt(async () => {
      const existing = tasks.find((t) => t.id === id);
      if (!existing) throw new Error('That task no longer exists.');
      // An undefined dueDate in `input` overrides the old date, which clears it
      const saved = await taskApi.replaceTask({ ...existing, ...input });
      setTasks((current) => current.map((t) => (t.id === id ? saved : t)));
    });

  const changeStatus = (id: string, status: TaskStatus) =>
    attempt(async () => {
      const saved = await taskApi.updateTaskStatus(id, status);
      setTasks((current) => current.map((t) => (t.id === id ? saved : t)));
    });

  const deleteTask = (id: string) =>
    attempt(async () => {
      await taskApi.deleteTask(id);
      setTasks((current) => current.filter((t) => t.id !== id));
    });

  if (loading) {
    return (
      <div className="d-flex align-items-center gap-2 text-muted" role="status">
        <span className="spinner-border spinner-border-sm" aria-hidden="true" />
        Loading tasks…
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="alert alert-danger d-flex align-items-center justify-content-between" role="alert">
        <span>{loadError}</span>
        <button className="btn btn-sm btn-outline-danger" onClick={retry}>
          Retry
        </button>
      </div>
    );
  }

  // Typed value handed to every child route. The object is rebuilt on each render;
  // Lesson 9 covers useMemo if this ever matters.
  const value: TasksContextValue = { tasks, createTask, updateTask, changeStatus, deleteTask };

  return (
    <>
      {actionError && (
        <div className="alert alert-danger d-flex align-items-center justify-content-between" role="alert">
          <span>{actionError}</span>
          <button type="button" className="btn-close" aria-label="Dismiss" onClick={() => setActionError(null)} />
        </div>
      )}
      <Outlet context={value} />
    </>
  );
}
