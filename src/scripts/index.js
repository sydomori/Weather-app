import { logMessage } from "./weather.app.js";

logMessage("Weather App Initialized");

const button = document.querySelector(".weather-button");
button.addEventListener("click", () => {
  logMessage("Get Weather button clicked");
});