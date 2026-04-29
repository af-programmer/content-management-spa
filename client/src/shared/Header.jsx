import { useAuth } from '../auth/AuthContext';
import './Header.css';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          Welcome, {user?.name || user?.username}
        </h1>
        
        <div className="header-user-info">
          Logged in as: {user?.username}
        </div>
      </div>
    </header>
  );
};

export default Header;