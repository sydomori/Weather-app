import { ModalLogic } from "./modal.logic";
import { getWeatherData } from "./weather.app";
import { capitalizeFirstLetter } from "./modal.logic";

let weatherData = null;
let currentUnit = "C";
let lastWeatherData = null;

const tempButton = document.querySelector(".change-temp-button");
tempButton.addEventListener("click", () => {
  currentUnit = currentUnit === "C" ? "F" : "C";
  updateButnUnit();
  if(lastWeatherData){
    domLogic.updateAll(lastWeatherData.cleanData, currentUnit);
    domLogic.updateForecast(lastWeatherData.forecastData, currentUnit);
  }
})

export function updateButnUnit(){
  if(currentUnit === "C"){
    tempButton.textContent = "°F";
  }else{
    tempButton.textContent = "°C";
  }
}

function toCelcius(f){
  return ((f - 32) * 5) / 9;
}

export function getDayName (dateString){
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}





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

    weatherData = await getWeatherData(location);

    lastWeatherData = weatherData;

    domLogic.updateAll(weatherData.cleanData, currentUnit);
    domLogic.updateForecast(weatherData.forecastData, currentUnit);

  } catch (error) {
    console.error("Error fetching weather data:", error);
    alert("Failed to fetch weather data. Please try again later.");
  } finally {
    domLogic.hideLoadingSpinner();
  }
}


export const extractWeatherData = (data) =>{
 return{
  address:data.address,
  day: getDayName(data.days[0].datetime),
  date: data.days[0].datetime,
  time: data.currentConditions.datetime,
  tempC: toCelcius(data.currentConditions.temp),
  tempF: data.currentConditions.temp,
  windspeed: data.currentConditions.windspeed,
  humidity: data.currentConditions.humidity,
  conditions: data.currentConditions.conditions,
  iconUrl: getIconUrl(data.currentConditions.icon),
  precipitation: data.currentConditions.precip,
  uvIndex: data.currentConditions.uvindex
 }
}

export const extractForecastData = (data) => {
  return data.days.slice(1,4).map(day => ({
    day: getDayName(day.datetime),
    date: day.datetime,
    tempC: toCelcius(day.temp),
    tempF: day.temp,
    conditions: day.conditions,
    iconUrl: getIconUrl(day.icon),
    precipitation: day.precip,
    uvIndex: day.uvindex
  }));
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
  updateDay: (weather) => {
    const dayDisplay = document.querySelector(".day-today");
    dayDisplay.textContent = weather.day;
  },
  updateTemperature: (weather,unit) => {
    const tempDisplay = document.querySelector(".temp-value");
    const temp = unit === "C" ? weather.tempC : weather.tempF;

    if (unit === "C") {
      tempDisplay.textContent = `${weather.tempC}°C`;
    } else {
      tempDisplay.textContent = `${weather.tempF}°F`;
    }
    tempDisplay.textContent = `${Math.round(temp)}°${unit}`;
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
    domLogic.updateTemperature(weather,currentUnit);
    domLogic.updateDescription(weather);
    domLogic.updateHumidity(weather);
    domLogic.updateWindSpeed(weather);
    domLogic.updatePrecipitation(weather);
    domLogic.updateUvIndex(weather);
    domLogic.updateIcon(weather);
    domLogic.updateDay(weather);

  },
  updateForecast : (forecast,unit)=>{
    const forecastCards = document.querySelectorAll(".forecast-card");
    forecastCards.forEach((card,index)=>{
      const dayData = forecast[index]
      if(!dayData) return;

      const date = card.querySelector(".forecast-date");
      const temp = card.querySelector(".forecast-temp");
      const conditions = card.querySelector(".forecast-conditions");
      const icon = card.querySelector(".forecast-icon");
      date.textContent = forecast[index].day;

      //choose temp based on unit
      const temprature = unit === "C" ? dayData.tempC : dayData.tempF;

      temp.textContent = `${Math.round(temprature)}°${unit}`;
      conditions.textContent = forecast[index].conditions;
      icon.src = forecast[index].iconUrl;
      icon.alt = forecast[index].conditions;
    })
  }

}

const getIconUrl = (iconName) => {
  return `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/SVG/1st%20Set%20-%20Color/${iconName}.svg`;
}





  
