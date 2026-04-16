import { getWeather } from "../services/weatherService.js";

// Test 1: ciudad válida
export const testValidCity = async () => {
  try {
    const data = await getWeather("Santiago");

    if (data && data.temperature !== undefined) {
      console.log("✅ Test ciudad válida: OK");
    } else {
      console.error("❌ Test ciudad válida: FAIL");
    }

  } catch (error) {
    console.error("❌ Test ciudad válida: ERROR", error);
  }
};


// Test 2: ciudad inválida
export const testInvalidCity = async () => {
  try {
    await getWeather("asdasdasd123123");
    console.error("❌ Test ciudad inválida: FAIL");

  } catch (error) {
    console.log("✅ Test ciudad inválida: OK");
  }
};