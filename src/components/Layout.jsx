import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <h1>Quiz Practice</h1>
          <p>Mini project React luyện tập trắc nghiệm</p>
        </div>

        {user && (
          <div className="user-box">
            <span>{user.fullName}</span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        )}
      </header>

      {user && (
        <nav className="navbar">
          <NavLink to="/topics">Chủ đề luyện tập</NavLink>
          <NavLink to="/histories">Bài đã luyện tập</NavLink>
        </nav>
      )}

      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
