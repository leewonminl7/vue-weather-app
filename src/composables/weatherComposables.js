import axios from "axios";

export function getInfo() {

  async function getWeatherInfo(city) {
    const API_KEY = import.meta.env.VITE_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.code}&appid=${API_KEY}`
    const res = await axios.get(url);
    const { main, wind, weather } = res.data;
    const weatherRes = {
      label: city.label,
      code: city.code,
      temperature: disTemp(main.temp),
      humidity: main.humidity,
      wind: wind.speed,
      icon: `https://openweathermap.org/img/wn/${weather[0].icon}.png`
    }
    return weatherRes;
  }

  function disTemp(temperature) {
    return (temperature - 273.15).toFixed(1);
  }

  return {
    getWeatherInfo
  }
}