import '../App.css'; 
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div>
      <nav className="custom-nav">
        <Link to="/" className="nav-logo">UBE</Link>
        <ul className="nav-links">
          <li><Link to="/" className={isActive('/')}>HOME</Link></li>
          <li><Link to="/about" className={isActive('/about')}>ABOUT</Link></li>
          <li><Link to="/gallery" className={isActive('/gallery')}>GALLERY</Link></li>
        </ul>
      </nav>

      {/* Keep this wrapper entirely free of bounded container classes */}
      <main className="main-content">
        <Outlet />
      </main>

      <footer className="custom-footer">
        <p>© 2026 UBE • All Rights Reserved</p>
      </footer>
    </div>
  );
}