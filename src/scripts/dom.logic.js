import { ModalLogic } from "./modal.logic";
import { getWeatherData } from "./weather.app";
import { capitalizeFirstLetter } from "./modal.logic";

export const handleWeather = async(location)=>{
  /*
  const weatherData = await getWeatherData(location);
  if (!location) return;
  if (!weatherData) return;
  console.log("weather data in dom.logic.js", weatherData);
  domLogic.updateAll(weatherData);
  */
  if(!location) return;

  try{
    domLogic.showLoadingSpinner();

    const weatherData = await getWeatherData(location);

    domLogic.updateAll(weatherData);
  } catch (error) {
    console.error("Error fetching weather data:", error);
    alert("Failed to fetch weather data. Please try again later.");
  } finally {
    domLogic.hideLoadingSpinner();
  }
}

export const extractWeatherData =(data)=>{
 return{
  address:data.address,
  date: data.days[0].datetime,
  time: data.currentConditions.datetime,
  temp: data.currentConditions.temp,
  windspeed: data.currentConditions.windspeed,
  humidity: data.currentConditions.humidity,
  conditions: data.currentConditions.conditions,
  iconUrl: getIconUrl(data.currentConditions.icon),
  precipitation: data.currentConditions.precip,
  uvIndex: data.currentConditions.uvindex
 }
}

export const clearInput = () => {
  const input = document.querySelector("#location-input");
  input.value = "";
}

export const domLogic = {
  updateLocation: (weather) => {
    const locationDisplay = document.querySelector(".city");
    locationDisplay.textContent = capitalizeFirstLetter(weather.address);
  },
  updateDateTime: (weather) => {
    const dateDisplay = document.querySelector(".date-today");
    const timeDisplay = document.querySelector(".time");
    dateDisplay.textContent = weather.date;
    timeDisplay.textContent = weather.time;
  },
  updateTemperature: (weather) => {
    const tempDisplay = document.querySelector(".temp-value");
    tempDisplay.textContent = `${weather.temp}°F`;
  },
  updateHumidity: (weather) => {
    const humidityDisplay = document.querySelector(".humidity-val");
    humidityDisplay.textContent = `${weather.humidity}%`;
  },
  updateWindSpeed : (weather) => {
    const windDisplay = document.querySelector(".wind-speed-val");
    windDisplay.textContent = `${weather.windspeed} km/h`;
  },
  updatePrecipitation : (weather) => {
    const precipitationDisplay = document.querySelector(".precip-val");
    precipitationDisplay.textContent = `${weather.precipitation}%`;
    if(weather.precipitation===null || weather.precipitation===undefined){
      precipitationDisplay.textContent = "0%";
    }
  },
  updateUvIndex : (weather) => {
    const uvIndexDisplay = document.querySelector(".uv-index-val");
    uvIndexDisplay.textContent = weather.uvIndex;
  },

  updateDescription : (weather) => {
    const descriptionDisplay = document.querySelector(".weather-description");
    descriptionDisplay.textContent = `It's currently ${weather.conditions}`;
  },
  updateIcon : (weather) => {
    const iconDisplay = document.querySelector(".weather-icon-img");
    iconDisplay.src = weather.iconUrl;
    iconDisplay.alt = weather.conditions;
  },
  showLoadingSpinner: ()=>{
    const spinner = document.querySelector(".loading-spinner");
    spinner.classList.remove("hidden");
  },
  hideLoadingSpinner: ()=>{
    const spinner = document.querySelector(".loading-spinner");
    spinner.classList.add("hidden");
  },
  updateAll : (weather)=>{
    domLogic.updateLocation(weather);
    domLogic.updateDateTime(weather);
    domLogic.updateTemperature(weather);
    domLogic.updateDescription(weather);
    domLogic.updateHumidity(weather);
    domLogic.updateWindSpeed(weather);
    domLogic.updatePrecipitation(weather);
    domLogic.updateUvIndex(weather);
    domLogic.updateIcon(weather);

  }

}

const getIconUrl = (iconName) => {
  return `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/SVG/1st%20Set%20-%20Color/${iconName}.svg`;
}





  
