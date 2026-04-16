export const fetchWeather = async (latitude, longitude) => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
  );

  if (!response.ok) {
    throw new Error("Error al obtener datos del clima");
  }

  return response.json();
};