import { RouterProvider } from 'react-router';
import { router } from './app/router';

// RouterProvider reads the route tree and renders whichever route matches the URL
export default function App() {
  return <RouterProvider router={router} />;
}
