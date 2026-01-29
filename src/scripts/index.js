import { logMessage } from "./weather.app.js";
import "../styles/weather.app.css";
import "../styles/weather.card.1.css";
import "../styles/weather.card.2.css";

logMessage("Weather App Initialized");

const button = document.querySelector(".weather-button");
button.addEventListener("click", () => {
  logMessage("Get Weather button clicked");
});