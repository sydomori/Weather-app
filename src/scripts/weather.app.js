import { ModalLogic } from "./modal.logic";
//const url = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/nairobi?unitGroup=us&key=YS32DAZFVUSWFN4AC4HNBVDHZ&contentType=json';
const getWeatherData = async (location) => {
  //const location = ModalLogic.handleDialogClose();
  console.log(location);
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=YS32DAZFVUSWFN4AC4HNBVDHZ&contentType=json`;
  console.log(url);
  try{
    const response =  await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
  }catch(error){
    console.error("Error fetching weather data:", error);
  }
};

export { getWeatherData };

