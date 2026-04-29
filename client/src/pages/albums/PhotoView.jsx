import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import useAlbums from '../../hooks/useAlbums';
import AddItem from '../../shared/AddItem';
import EditItem from '../../shared/EditItem';
import DeleteItem from '../../shared/DeleteItem';
import useLocalStorage from '../../hooks/useLocalStorage';
import './Albums.css';

const PhotoView = ({ albumId }) => {
  const { user } = useAuth();
  const { fetchAlbumPhotos, updatePhoto, createPhoto, deletePhoto } = useAlbums();
  const [photos, setPhotos] = useState([]);
  const [newPhoto, setNewPhoto] = useLocalStorage(`newPhoto_${albumId}`, { title: '', url: '' });
  const [currentPhoto, setCurrentPhoto] = useLocalStorage(`currentPhoto_${albumId}`, 0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  const loadPhotos = async (page = 1, append = false) => {
    const data = await fetchAlbumPhotos(albumId, page, 6, !append);
    setPhotos(prev => append ? [...prev, ...data] : data);
    setHasMore(data.length === 6);
    setLoading(false);
  };

  useEffect(() => {
    loadPhotos();
  }, [albumId]);

  const handleAddPhoto = async (title, url) => {
    const created = await createPhoto({ 
      albumId: parseInt(albumId), 
      title,
      url,
      thumbnailUrl: url
    });
    setPhotos([created, ...photos]);
  };

  const handleDeletePhoto = async (photoId) => {
    await deletePhoto(photoId);
    const newPhotos = photos.filter(p => p.id !== photoId);
    setPhotos(newPhotos);
    if (currentPhoto >= newPhotos.length) {
      setCurrentPhoto(Math.max(0, newPhotos.length - 1));
    }
  };

  const handleUpdatePhoto = async (photoId, title, url) => {
    const updated = await updatePhoto(photoId, { title, url });
    setPhotos(photos.map(p => p.id === photoId ? updated : p));
  };

  const nextPhoto = () => {
    const next = Math.min(photos.length - 1, currentPhoto + 1);
    setCurrentPhoto(next);
    if (next >= photos.length - 1 && hasMore) {
      loadPhotos(Math.floor(photos.length / 6) + 1, true);
    }
  };

  if (loading) return <div>Loading...</div>;

  const currentPhotoData = photos[currentPhoto];

  return (
    <>
      <div className="album-header">
        <Link to={`/users/${user.id}/albums`} className="back-button">← Back to Albums</Link>
        <h2>Album Photos</h2>
      </div>
      <AddItem 
        value={newPhoto.title} 
        setValue={(title) => setNewPhoto({...newPhoto, title})} 
        secondValue={newPhoto.url}
        setSecondValue={(url) => setNewPhoto({...newPhoto, url})}
        onAdd={handleAddPhoto}
        placeholder="Photo title"
        secondPlaceholder="Photo URL"
        buttonText="Add Photo"
      />
      {!photos.length || !currentPhotoData ? (
        <div>No photos in this album yet.</div>
      ) : (
        <div className="photo-slider">
          <button onClick={() => setCurrentPhoto(Math.max(0, currentPhoto - 1))} disabled={currentPhoto === 0}>←</button>
          <div className="current-photo">
            <div className="photo-display">
              <img src={currentPhotoData.url} alt={currentPhotoData.title} />
              <h3>{currentPhotoData.title}</h3>
              <div className="photo-actions">
                <EditItem 
                  titleValue={currentPhotoData.title} 
                  value={currentPhotoData.url} 
                  onSave={(title, url) => handleUpdatePhoto(currentPhotoData.id, title, url)} 
                  placeholder="Photo URL" 
                  itemId={currentPhotoData.id}
                />
                <DeleteItem onDelete={() => handleDeletePhoto(currentPhotoData.id)} />
              </div>
            </div>
          </div>
          <button onClick={nextPhoto} disabled={currentPhoto >= photos.length - 1}>→</button>
        </div>
      )}
      <div className="photo-counter">{photos.length > 0 && `${currentPhoto + 1} / ${photos.length}`}</div>
    </>
  );
};

export default PhotoView;
