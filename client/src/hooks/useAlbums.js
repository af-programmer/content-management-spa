import useCachedApi from './useCachedApi';

const useAlbums = () => {
  const { cachedApiCall } = useCachedApi();

  const fetchUserAlbums = (userId) => cachedApiCall(`/albums?userId=${userId}`);

  const fetchAlbumPhotos = (albumId, page = 1, limit = 6, skipCache = false) => {
    return cachedApiCall(`/photos?albumId=${albumId}&_page=${page}&_limit=${limit}`, { skipCache })
      .then(photos => {
        const filteredPhotos = photos.filter(photo => photo.albumId === parseInt(albumId));
        return filteredPhotos;
      });
  };

  // const createAlbum = async (albumData) => {
  //   const albums = await cachedApiCall('/albums', { skipCache: true });
  //   const maxId = Math.max(...albums.map(a => parseInt(a.id)), 0);
  //   const newId = (maxId + 1).toString();
  //   return cachedApiCall('/albums', {
  //     method: 'POST',
  //     body: JSON.stringify({ ...albumData, id: newId })
  //   });
  // };
  const createAlbum = (albumData) => cachedApiCall('/albums', {
    method: 'POST',
    body: JSON.stringify(albumData)
  });

  const updateAlbum = (albumId, albumData) => cachedApiCall(`/albums/${albumId}`, {
    method: 'PUT', body: JSON.stringify(albumData)
  });

  const deleteAlbum = async (albumId) => {
    const photos = await cachedApiCall('/photos', { skipCache: true });
    const albumPhotos = photos.filter(photo => photo.albumId === parseInt(albumId));
    await Promise.all(albumPhotos.map(photo => deletePhoto(photo.id)));

    return cachedApiCall(`/albums/${albumId}`, {
      method: 'DELETE'
    });
  };

  // const createPhoto = async (photoData) => {
  //   const photos = await cachedApiCall('/photos', { skipCache: true });
  //   const maxId = Math.max(...photos.map(p => parseInt(p.id)), 0);
  //   return cachedApiCall('/photos', {
  //     method: 'POST',
  //     body: JSON.stringify({ ...photoData, id: (maxId + 1).toString() })
  //   });
  // };

  const createPhoto = (photoData) => cachedApiCall('/photos', {
    method: 'POST',
    body: JSON.stringify(photoData)
  });

  const updatePhoto = (photoId, photoData) => cachedApiCall(`/photos/${photoId}`, {
    method: 'PUT', body: JSON.stringify(photoData)
  });

  const deletePhoto = (photoId) => cachedApiCall(`/photos/${photoId}`, {
    method: 'DELETE'
  });

  return {
    fetchUserAlbums, fetchAlbumPhotos,
    createAlbum, updateAlbum, deleteAlbum,
    createPhoto, updatePhoto, deletePhoto
  };
};

export default useAlbums;
