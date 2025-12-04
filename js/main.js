import { fetchWeather } from "./api.js";
import { displayWeather, changeBackground } from "./dom.js";

const inputBox = document.getElementById("input-box");

const getWeatherData = city => {
  fetchWeather(city).then(data => {
    if (data.cod == "400") return swal("Empty Input", "Please enter a city", "error");
    if (data.cod == "404") return swal("Bad Input", "City not found", "warning");
    displayWeather(data);
    changeBackground(data.weather[0].main);
    inputBox.value = "";
  });
};

inputBox.addEventListener("keypress", e => {
  if (e.key === "Enter") getWeatherData(inputBox.value);
});
