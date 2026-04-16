import { fetchCoords } from "../api/geocodingApi.js";
import { fetchWeather } from "../api/weatherApi.js";
import { getCache, setCache } from "../utils/cache.js";

/**
 * Obtiene el clima actual de una ciudad utilizando la API de Open-Meteo.
 *
 * @param {string} city
 * @returns {Promise<{city: string, temperature: number}>}
 */
export const getWeather = async (city) => {
  const cacheKey = `weather_${city.toLowerCase()}`;

  // 1. Revisar cache
  const cachedData = getCache(cacheKey);
  if (cachedData) {
    console.log("Usando cache");
    return cachedData;
  }

  // 2. Geocoding
  const geoData = await fetchCoords(city);

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Ciudad no encontrada");
  }

  const { latitude, longitude, name } = geoData.results[0];

  // 3. Weather
  const weatherData = await fetchWeather(latitude, longitude);

  const result = {
    city: name,
    temperature: weatherData.current.temperature_2m,
  };

  // 4. Guardar en cache
  setCache(cacheKey, result);

  return result;
};