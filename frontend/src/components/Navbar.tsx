import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar">
      <div className="container">
        <h1>NestJS CRUD App</h1>
        <nav>
          <Link to="/products">Products</Link>
          {isAuthenticated ? (
            <>
              <span style={{ marginLeft: '20px', opacity: 0.9 }}>
                {user?.firstName} {user?.lastName}
              </span>
              <button
                onClick={handleLogout}
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  marginLeft: '20px',
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </div>
  );
};
