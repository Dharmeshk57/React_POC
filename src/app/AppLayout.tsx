import { NavLink, Outlet } from 'react-router';

// Top-level layout route: the navbar stays on screen while the child route changes.
// <Outlet /> is the slot where the matched child renders.
export default function AppLayout() {
  return (
    <>
      <nav className="navbar navbar-expand bg-body-tertiary border-bottom">
        <div className="container" style={{ maxWidth: 720 }}>
          <NavLink className="navbar-brand" to="/tasks">
            Task Manager
          </NavLink>
          <div className="navbar-nav">
            {/* NavLink adds an "active" class when its route matches, unlike a plain Link */}
            <NavLink className="nav-link" to="/tasks">
              Tasks
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="container py-4" style={{ maxWidth: 720 }}>
        <Outlet />
      </main>
    </>
  );
}
