const apiKey = "7d7da18f5604e400c02dc31e6609f6d7";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("weather");
const errorEl = document.getElementById("error");

const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const conditionEl = document.getElementById("condition");
const iconEl = document.getElementById("icon");

async function getWeather(city) {
  try {
    weatherDiv.classList.add("hidden");
    errorEl.classList.add("hidden");

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    console.log(response);

    if (!response.ok) {
      throw new Error("❌ No results found for this city");
    }
    const data = await response.json();
    console.log(data);
    cityNameEl.textContent = data.name;
    tempEl.textContent = data.main.temp;
    humidityEl.textContent = data.main.humidity;
    conditionEl.textContent = data.weather[0].description;
    iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherDiv.classList.remove("hidden");
    if (data) {
      let { name, lat, lon } = data;
      showLocationWeather(name, lat, lon);
    }
  } catch (error) {
    errorEl.textContent = error.message;
    errorEl.classList.remove("hidden");
  }
}

function showLocationWeather(name, lat, lon) {
  console.log(name);
  let currentCityEl = document.getElementById("currentCity");
  currentCityEl.textContent = name;

  let currentWeatherDiv = document.getElementById("currentLocationWeather");

  const mapUrl = `https://www.google.com/maps?q=${lat},${lon}&hl=es;z=14&output=embed`;

  const mapFrame = document.getElementById("mapFrame");
  mapFrame.src = mapUrl;

  currentWeatherDiv.classList.remove("hidden");
}

searchBtn.addEventListener("click", () => {
  let city = cityInput.value.toLowerCase().trim();
  if (city === "") return;
  getWeather(city);
});
