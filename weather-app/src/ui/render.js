export const renderLoading = () => {
  const app = document.getElementById("app");

  app.innerHTML = `<p>⏳ Cargando clima...</p>`;
};

export const renderWeather = (weather) => {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>${weather.city}</h2>
    <p>🌡️ Temperatura: ${weather.temperature}°C</p>
  `;
};

export const renderError = (message) => {
  const app = document.getElementById("app");

  app.innerHTML = `<p style="color:red;">❌ ${message}</p>`;
};