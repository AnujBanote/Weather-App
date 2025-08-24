let humidityEl = document.querySelector(".humidity");
let windEl = document.querySelector(".wind");
let tempEl = document.querySelector(".temp");
let cityEl = document.querySelector(".city");
let inputCityEl = document.querySelector("#input");
let searchbtn = document.querySelector("#searchbtn");
let weatherIcon = document.querySelector(".weather-icon");
let weatherEl = document.querySelector(".weather");

const apiKey = "50043ba5c72001d1fa697d6092a5b557";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    weatherEl.style.display = "none";
    return;
  }
  let data = await response.json();
  cityEl.innerHTML = `${data.name}`;
  tempEl.textContent = `${Math.round(data.main.temp)}°c`;
  humidityEl.textContent = `${data.main.humidity}%`;
  windEl.textContent = `${data.wind.speed}Km/h`;
  console.log(data)

  let weather = data.weather[0].main;
  weatherIcon.src = `/assets/${weather}.png`;
  document.querySelector(".error").style.display = "none";
  weatherEl.style.display = "block";
}

searchbtn.addEventListener("click", function () {
  checkWeather(inputCityEl.value);
});
