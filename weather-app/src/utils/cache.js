// src/utils/cache.js

const CACHE_DURATION = 60 * 60 * 1000; // 1 hora en ms

/**
 * Guarda datos en cache
 */
export const setCache = (key, data) => {
  const item = {
    data,
    timestamp: Date.now(),
  };

  localStorage.setItem(key, JSON.stringify(item));
};

/**
 * Obtiene datos del cache si siguen válidos
 */
export const getCache = (key) => {
  const itemStr = localStorage.getItem(key);

  if (!itemStr) return null;

  const item = JSON.parse(itemStr);

  const now = Date.now();

  // verificar expiración
  if (now - item.timestamp > CACHE_DURATION) {
    localStorage.removeItem(key);
    return null;
  }

  return item.data;
};