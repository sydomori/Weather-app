import { ModalLogic } from "./modal.logic";
import {extractWeatherData} from "./dom.logic";
import { extractForecastData } from "./dom.logic";
import { getDayName } from "./dom.logic";
//const url = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/nairobi?unitGroup=us&key=YS32DAZFVUSWFN4AC4HNBVDHZ&contentType=json';
const getWeatherData = async (location) => {
  //const location = ModalLogic.handleDialogClose();
  console.log("received location:", location);
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=YS32DAZFVUSWFN4AC4HNBVDHZ&contentType=json`;
  console.log('url:', url);
  try{
    const response =  await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Raw Data:", data);

    const cleanData = extractWeatherData(data);
    console.log("Clean Data:", cleanData);
    const dayName = getDayName(cleanData.date);
    console.log("Day Name:", dayName);

    
    const forecastData = extractForecastData(data);
    console.log(forecastData);
    

    return {cleanData,forecastData};
  }catch(error){
    console.error("Error fetching weather data:", error);
  }
};

export { getWeatherData };

