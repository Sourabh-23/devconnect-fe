import { Link, useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="nav-bar">
      <div>
        <div className="brand">DevConnect</div>
        <div className="brand-subtitle">Build, connect, share.</div>
      </div>
      <div className="nav-links">
        <Link to="/">Feed</Link>
        <Link to="/profile">Profile</Link>
        {!token ? <Link to="/login">Login</Link> : <button onClick={handleLogout}>Logout</button>}
      </div>
    </nav>
  );
};

export default Nav;
