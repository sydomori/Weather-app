import "../styles/weather.app.css";
import "../styles/weather.card.1.css";
import "../styles/weather.card.2.css";
import "../styles/modal.styles.css";
import { ModalLogic } from "./modal.logic.js";
import { getWeatherData } from "./weather.app.js";
import { handleWeather } from "./dom.logic.js";
import { clearInput } from "./dom.logic.js";
import { domLogic } from "./dom.logic.js";
import { updateButnUnit } from "./dom.logic.js";



document.addEventListener("DOMContentLoaded", () => {
  // Initial weather fetch for default location
  const defaultLocation = "Nairobi";
  handleWeather(defaultLocation);
  domLogic.updateLocation({address: defaultLocation});
});

updateButnUnit();

ModalLogic.init();

ModalLogic.handleDialogClose(handleWeather);

