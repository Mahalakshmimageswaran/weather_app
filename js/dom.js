import { dateManage, getTime, getIconClass } from "./utils.js";

export const displayWeather = weather => {
  const el = document.getElementById("weather-body");
  const today = new Date();

  el.classList.remove("hidden");
  el.innerHTML = `
    <div class="font-bold text-lg">
      <div>${weather.name}, ${weather.sys.country}</div>
      <div>${dateManage(today)}</div>
    </div>

    <div class="pt-2">
      <div class="text-6xl font-extrabold">${Math.round(weather.main.temp)}°C</div>
      <div class="text-2xl mt-1">${weather.weather[0].main} 
        <i class="${getIconClass(weather.weather[0].main)}"></i>
      </div>
      <div class="mt-2">${Math.floor(weather.main.temp_min)}°C (min) / ${Math.ceil(weather.main.temp_max)}°C (max)</div>
      <div class="opacity-90 text-md">Updated at ${getTime(today)}</div>
    </div>

    <hr class="border-white/30">

    <div class="text-sm leading-6">
      Feels like ${weather.main.feels_like}°C |
      Humidity ${weather.main.humidity}% <br>
      Pressure ${weather.main.pressure} mb |
      Wind ${weather.wind.speed} KMPH
    </div>
  `;
};

export const changeBackground = status => {
  const map = {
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
  document.body.style.backgroundImage = `url(img/${map[status] || "bg.jpg"})`;
};
