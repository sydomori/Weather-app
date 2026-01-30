import "../styles/weather.app.css";
import "../styles/weather.card.1.css";
import "../styles/weather.card.2.css";
import "../styles/modal.styles.css";
import { ModalLogic } from "./modal.logic.js";
import { getWeatherData } from "./weather.app.js";

console.log(ModalLogic);

ModalLogic.init();

ModalLogic.handleDialogClose(getWeatherData);
