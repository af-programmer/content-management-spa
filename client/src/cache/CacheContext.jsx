import { createContext, useContext, useState, useEffect } from 'react';

const CacheContext = createContext();

export const CacheProvider = ({ children }) => {
  const [cache, setCache] = useState({});
  const [timestamps, setTimestamps] = useState({});

  const createKey = (url, options = {}) => {
    const params = options.params ? JSON.stringify(options.params) : '';
    return `${url}${params}`;
  };


  const getTTL = (key) => {
    if (key.includes('users')) return 30 * 60 * 1000;
    if (key.includes('posts')) return 5 * 60 * 1000;
    if (key.includes('comments')) return 2 * 60 * 1000;
    if (key.includes('albums')) return 15 * 60 * 1000;
    if (key.includes('todos')) return 1 * 60 * 1000;
    return 10 * 60 * 1000;
  };

  const setCacheData = (key, data) => {
    setCache(prev => ({ ...prev, [key]: data }));
    setTimestamps(prev => ({ ...prev, [key]: Date.now() }));
  };

  const getCacheData = (key) => {
    const data = cache[key];
    const timestamp = timestamps[key];

    if (!data || !timestamp) return null;

    const ttl = getTTL(key);
    const isExpired = Date.now() - timestamp > ttl;

    if (isExpired) {
      const newCache = { ...cache };
      const newTimestamps = { ...timestamps };
      delete newCache[key];
      delete newTimestamps[key];
      setCache(newCache);
      setTimestamps(newTimestamps);
      return null;
    }
    return data;
  };

  const invalidateCache = (pattern) => {
    const newCache = { ...cache };
    const newTimestamps = { ...timestamps };

    for (const key in newCache) {
      if (key.includes(pattern)) {
        delete newCache[key];
        delete newTimestamps[key];
      }
    }
    setCache(newCache);
    setTimestamps(newTimestamps);
  };

  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      const keysToDelete = [];

      for (const key in timestamps) {
        const ttl = getTTL(key);
        if (now - timestamps[key] > ttl) {
          keysToDelete.push(key);
        }
      }

      if (keysToDelete.length > 0) {
        const newCache = { ...cache };
        const newTimestamps = { ...timestamps };
        keysToDelete.forEach(key => {
          delete newCache[key];
          delete newTimestamps[key];
        });
        setCache(newCache);
        setTimestamps(newTimestamps);
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(cleanup);
  }, [cache, timestamps]);

  const value = {
    createKey,
    setCacheData,
    getCacheData,
    invalidateCache
  };

  return (
    <CacheContext.Provider value={value}>
      {children}
    </CacheContext.Provider>
  );
};

export const useCache = () => {
  const context = useContext(CacheContext);
  if (!context) {
    throw new Error('useCache must be used within CacheProvider');
  }
  return context;
};

