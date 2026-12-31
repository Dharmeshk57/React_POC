import { Link } from 'react-router';

// Catch-all route (path '*'): any URL that matches nothing else lands here
export default function NotFoundPage() {
  return (
    <>
      <h1 className="h3">Page not found</h1>
      <p className="text-muted">
        <Link to="/tasks">Back to tasks</Link>
      </p>
    </>
  );
}
