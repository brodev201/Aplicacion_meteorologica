## Resumen del Proyecto
https://docs.google.com/document/d/1PHFlRI8AsjmIwXywwco637orvGgNODLG/edit?usp=sharing&ouid=105789636196871160844&rtpof=true&sd=true

Esta es una aplicación web sencilla desarrollada en JavaScript que permite a los usuarios consultar el clima actual de una ciudad ingresando su nombre. La aplicación utiliza la API de Open-Meteo para obtener datos meteorológicos en tiempo real, mostrando la temperatura de forma clara y amigable en pantalla.

---

## Instrucciones de Instalación

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1. Clona o descarga este repositorio:

   ```bash
   git clone <url-del-repositorio>
   ```

2. Abre la carpeta del proyecto en VS Code.

3. Instala la extensión **Live Server** en VS Code (recomendado).

4. Ejecuta la aplicación:

   * Haz clic derecho en `public/index.html`
   * Selecciona **"Open with Live Server"**

---

## Guía de Uso

1. Ingresa el nombre de una ciudad en el campo de texto.
2. Haz clic en el botón **"Buscar"**.
3. La aplicación mostrará:

   * Nombre de la ciudad
   * Temperatura actual en grados Celsius

---

## Ejemplo de Resultados

### Entrada:

```plaintext
Santiago
```

### Salida esperada:

```plaintext
Santiago
🌡️ Temperatura: 22°C
```

### Fragmento de código:

```js
const temperature = weatherData.current.temperature_2m;

app.innerHTML = `
  <h2>${name}</h2>
  <p>🌡️ Temperatura: ${temperature}°C</p>
`;
```

---

## Funcionalidades

* Búsqueda de ciudades por nombre
* Conversión de ciudad a coordenadas (latitud y longitud)
* Consulta de datos meteorológicos en tiempo real
* Visualización de temperatura actual
* Interfaz simple e intuitiva
* Manejo básico de errores

---

## Manejo de Errores

La aplicación incluye validaciones básicas para mejorar la experiencia del usuario:

* Si el campo está vacío:

  * Se muestra una alerta solicitando ingresar una ciudad
* Si la ciudad no existe:

  * Se muestra un mensaje indicando que no fue encontrada
* Si ocurre un error en la API:

  * Se muestra un mensaje genérico de error en consola y alerta

```js
if (!city) {
  alert("Por favor ingresa una ciudad");
}
```

---

## Seguridad y Ética

- Validación de entradas del usuario
- Manejo de errores para evitar fallos silenciosos
- Uso de API pública sin exponer claves sensibles
- Uso responsable de código asistido por IA, revisando y comprendiendo las soluciones antes de implementarlas

---

## Información de la API

Esta aplicación utiliza la API pública de **Open-Meteo**, que no requiere autenticación.

### Endpoints utilizados:

* **Geocoding (ciudad → coordenadas):**

  ```
  https://geocoding-api.open-meteo.com/v1/search?name={ciudad}
  ```

* **Clima actual:**

  ```
  https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m
  ```

---

## Mejoras Futuras

Algunas mejoras que se podrían implementar:

* Mostrar más datos (viento, humedad, clima general)
* Agregar íconos dinámicos según el clima
* Historial de búsquedas
* Geolocalización automática del usuario
* Mejor diseño visual (CSS o framework)
* Migración a TypeScript
* Separación completa en arquitectura modular (api, services, UI)

---

## Autor

Proyecto creado como práctica para reforzar conocimientos en JavaScript, consumo de APIs y manipulación del DOM por Benjamín Rodríguez Rodríguez.
