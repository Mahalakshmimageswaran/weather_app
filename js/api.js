const API_KEY = "4eb3703790b356562054106543b748b2";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = city => {
  return fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`)
    .then(response => response.json())
    .catch(error => console.error("API Error:", error));
};
