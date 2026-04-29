import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import useAlbums from '../../hooks/useAlbums';
import Search from '../../shared/Search';
import AddItem from '../../shared/AddItem';
import EditItem from '../../shared/EditItem';
import DeleteItem from '../../shared/DeleteItem';
import useLocalStorage from '../../hooks/useLocalStorage';
import './Albums.css';

const AlbumsGrid = () => {
  const { user } = useAuth();
  const { fetchUserAlbums, updateAlbum, createAlbum, deleteAlbum } = useAlbums();
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useLocalStorage('albumsSearch', '');
  const [searchBy, setSearchBy] = useLocalStorage('albumsSearchBy', 'title');
  const [newAlbum, setNewAlbum] = useLocalStorage('newAlbumInput', '');

  useEffect(() => {
    if (user?.id) {
      fetchUserAlbums(user.id).then(setAlbums);
    }
  }, [user?.id]);
  
  const filteredAlbums = Search.filter(albums, search, searchBy);

  return (
    <div className="albums-page">
      <h2>My Albums</h2>
      <div className="albums-controls">
        <AddItem 
          value={newAlbum} 
          setValue={setNewAlbum} 
          onAdd={async (title) => {
            const created = await createAlbum({ userId: user.id, title });
            setAlbums([...albums, created]);
          }} 
          placeholder="New album title" 
          buttonText="Add Album" 
        />
        <Search search={search} setSearch={setSearch} searchBy={searchBy} setSearchBy={setSearchBy} placeholder="Search albums..." />
      </div>
      <div className="albums-list">
        {filteredAlbums.map(album => (
          <div key={album.id} className="album-item">
            <Link to={`/users/${album.userId}/albums/${album.id}/photos`}><span>#{album.id}</span><span>{album.title}</span></Link>
            <div className="album-actions">
              <EditItem 
                value={album.title} 
                onSave={async (newTitle) => {
                  const updated = await updateAlbum(album.id, { title: newTitle });
                  setAlbums(albums.map(a => a.id === album.id ? updated : a));
                }} 
                placeholder="Album title" 
                itemId={album.id}
              />
              <DeleteItem onDelete={async () => {
                await deleteAlbum(album.id);
                setAlbums(albums.filter(a => a.id !== album.id));
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlbumsGrid;
