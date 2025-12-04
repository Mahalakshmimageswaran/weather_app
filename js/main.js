import { fetchWeather } from "./api.js";
import { displayWeather, changeBackground } from "./dom.js";

const input = document.getElementById("input-box");

const getWeatherData = city => {
  fetchWeather(city).then(data => {
    if (data.cod == "400") return swal("Empty Input", "Please enter a city", "error");
    if (data.cod == "404") return swal("Not Found", "City name is incorrect", "warning");

    displayWeather(data);
    changeBackground(data.weather[0].main);
    input.value = "";
  });
};

input.addEventListener("keypress", e => {
  if (e.key === "Enter") getWeatherData(input.value.trim());
});
