function search(event) {
  event.preventDefault();
  let searchInputElement = document.querySelector("#search-input");
  let city = searchInputElement.value;
  getWeather(city);
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let formattedDay = days[day];
  return `${formattedDay} ${hours}:${minutes}`;
}

let currentDateELement = document.querySelector("#current-date");
let currentDate = new Date();

currentDateELement.innerHTML = formatDate(currentDate);

let apiKey = "2344a1ef6tcaba987900e40cb31of63a";

function getWeather(city) {
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(displayWeather);
}

function displayWeather(response) {
  let cityElement = document.querySelector("#current-city");
  let temperatureElement = document.querySelector(".current-temperature-value");
  let humidityElement = document.querySelector(
    ".current-details strong:nth-of-type(1)"
  );
  let windElement = document.querySelector(
    ".current-details strong:nth-of-type(2)"
  );
  let iconElement = document.querySelector(".current-temperature-icon");
  let detailsElement = document.querySelector(".current-details");

  let temperature = Math.round(response.data.temperature.current);
  let city = response.data.city;
  let humidity = response.data.temperature.humidity;
  let wind = Math.round(response.data.wind.speed);
  let description = response.data.condition.description;
  let icon = response.data.condition.icon_url;

  cityElement.innerHTML = city;
  temperatureElement.innerHTML = temperature;
  humidityElement.innerHTML = `${humidity}%`;
  windElement.innerHTML = `${wind} km/h`;
  detailsElement.innerHTML = `
    ${formatDate(new Date())}, ${description}<br />
    Humidity: <strong>${humidity}%</strong>, Wind: <strong>${wind} km/h</strong>
  `;
  iconElement.innerHTML = `<img src="${icon}" alt="${description}" />`;
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", search);
