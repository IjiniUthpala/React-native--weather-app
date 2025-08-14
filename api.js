import axios from "axios";

const API_KEY = "9f2c3737cbe43c6cdffabf06b8dc0f34"; 
const URL = "https://api.openweathermap.org/data/2.5/weather?q=";

export const getWeather = async (city) => {
  try {
    console.log("Fetching URL:", `${URL}${city}&appid=${API_KEY}&units=metric`);
    const response = await axios.get(`${URL}${city}&appid=${API_KEY}&units=metric`);

    return {
      name: response.data.name,
      temp: response.data.main.temp,
      feels_like: response.data.main.feels_like,
      description: response.data.weather[0].description,
      icon: `http://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
      wind_speed: response.data.wind.speed,
      wind_gust: response.data.wind.gust || 0,
      wind_dir: response.data.wind.deg,
      humidity: response.data.main.humidity,
      visibility: response.data.visibility / 1000,
      pressure: response.data.main.pressure,
      precipitation: response.data.rain ? response.data.rain["1h"] : 0,
      timestamp: new Date().toISOString(), 
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};
