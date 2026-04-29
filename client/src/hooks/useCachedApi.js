import { useState } from 'react';
import { useCache } from '../cache/CacheContext';

const BASE_URL = 'http://localhost:3001';

const useCachedApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { createKey, getCacheData, setCacheData, invalidateCache } = useCache();

  const fetchJson = async (endpoint, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return response.json();
  };

  const execute = async (fn, cacheKey = null) => {
    setLoading(true);
    setError(null);

    try {
      if (cacheKey) {
        const cached = getCacheData(cacheKey);
        if (cached) return cached;
      }

      const result = await fn();
      if (cacheKey) {
        setCacheData(cacheKey, result);
      }
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cachedApiCall = async (endpoint, options = {}) => {
    const method = options.method || 'GET';
    const cacheKey = method === 'GET' && !options.skipCache
      ? createKey(endpoint, options)
      : null;

    const result = await execute(() => fetchJson(endpoint, options), cacheKey);

    if (method !== 'GET') {
      const resource = endpoint.split('/')[1];
      if (resource) invalidateCache(resource);
    }
    return result;
  };

  return {
    cachedApiCall,
    execute,
    loading,
    error
  };
};

export default useCachedApi;
