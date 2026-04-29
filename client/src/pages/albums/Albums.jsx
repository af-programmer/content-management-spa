import { Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import Layout from '../../shared/Layout';
import AlbumsGrid from './AlbumsGrid';
import PhotoView from './PhotoView';

const Albums = () => {
  const { user } = useAuth();
  const { albumId } = useParams();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <Layout>
      {albumId ? <PhotoView albumId={albumId} /> : <AlbumsGrid />}
    </Layout>
  );
};

export default Albums;