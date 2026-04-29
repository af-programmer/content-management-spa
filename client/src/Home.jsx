import { useAuth } from './auth/AuthContext';
import Layout from './shared/Layout';
import './styles/Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <Layout className="home-page-container">
      <div className="welcome-section">
        <h1 className="welcome-title">
          Welcome, {user?.name || user?.username}!
        </h1>
        <p className="welcome-description">
          Choose one of the options in the menu above to start working with the system
        </p>
      </div>
    </Layout>
  );
};

export default Home;