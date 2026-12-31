import { createBrowserRouter, Navigate } from 'react-router';
import TaskDetailsPage from '../features/tasks/TaskDetailsPage';
import TasksLayout from '../features/tasks/TasksLayout';
import TasksPage from '../features/tasks/TasksPage';
import AppLayout from './AppLayout';
import NotFoundPage from './NotFoundPage';

// The route tree mirrors the URL tree. Each level renders its child through <Outlet />:
//   /                 AppLayout (navbar) -> redirects to /tasks
//   /tasks            TasksLayout (shared state) -> TasksPage
//   /tasks/:taskId    TasksLayout (shared state) -> TaskDetailsPage
//   anything else     AppLayout -> NotFoundPage
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/tasks" replace /> },
      {
        path: 'tasks',
        element: <TasksLayout />,
        children: [
          { index: true, element: <TasksPage /> },
          { path: ':taskId', element: <TaskDetailsPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
