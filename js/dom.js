import { dateManage, getTime, getIconClass } from "./utils.js";

export const displayWeather = weather => {
  const weatherBody = document.getElementById("weather-body");
  const today = new Date();

  weatherBody.style.display = "block";
  weatherBody.innerHTML = `
      <div class="location-deatils">
        <div class="city">${weather.name}, ${weather.sys.country}</div>
        <div class="date">${dateManage(today)}</div>
      </div>
      <div class="weather-status">
        <div class="temp">${Math.round(weather.main.temp)}°C </div>
        <div class="weather">${weather.weather[0].main} <i class="${getIconClass(weather.weather[0].main)}"></i></div>
        <div class="min-max">${Math.floor(weather.main.temp_min)}°C (min) / ${Math.ceil(weather.main.temp_max)}°C (max)</div>
        <div class="updated-on">Updated as of ${getTime(today)}</div>
      </div>
      <hr>
      <div class="day-details">
         <div class="basic">Feels like ${weather.main.feels_like}°C | Humidity ${weather.main.humidity}% <br>
         Pressure ${weather.main.pressure} mb | Wind ${weather.wind.speed} KMPH</div>
      </div>
  `;
};

export const changeBackground = status => {
  const imageMap = {
    Clouds: "clouds.jpg",
    Rain: "rainy.jpg",
    Clear: "clear.jpg",
    Snow: "snow.jpg",
    Sunny: "sunny.jpg",
    Thunderstorm: "thunderstrom.jpg",
    Drizzle: "drizzle.jpg",
    Mist: "mist.jpg",
    Haze: "mist.jpg",
    Fog: "mist.jpg"
  };
  document.body.style.backgroundImage = `url(img/${imageMap[status] || "bg.jpg"})`;
};
