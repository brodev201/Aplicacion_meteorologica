import { getWeather } from "./services/weatherService.js";
import { renderWeather, renderLoading, renderError } from "./ui/render.js";

const button = document.getElementById("searchBtn");

button.addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    renderError("Por favor ingresa una ciudad");
    return;
  }

  try {
    renderLoading(); // 👈 antes del fetch

    const data = await getWeather(city);

    renderWeather(data);

  } catch (error) {
    console.error(error);
    renderError(error.message || "Error al obtener el clima");
  }
});


// TESTS: Descomentar solo cuando se vayan a ejecutar.
/*
 import { testValidCity, testInvalidCity } from "./tests/weatherTest.js";

testValidCity();
testInvalidCity(); */