const apiKey = "2643866220afdc97fbcf63ed87bb023d";
const apiURL =
  // "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";
  // "https://api.openweathermap.org/data/2.5/weather?";
  "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
  const response = await fetch(apiURL + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    document.querySelector(".error").style.display = "none";
    document.querySelector(".weather").style.display = "block";

    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src =
        "https://static.vecteezy.com/system/resources/previews/012/595/156/non_2x/realistic-white-cloud-free-png.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src =
        "https://static.vecteezy.com/system/resources/previews/040/502/066/non_2x/3d-illustration-sun-png.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src =
        "https://static.vecteezy.com/system/resources/previews/021/640/199/non_2x/3d-cloud-and-rain-icon-isolated-on-white-background-3d-weather-meteorology-forecast-and-nature-concept-cartoon-minimal-style-3d-heavy-rain-icon-render-illustration-vector.jpg";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src =
        "https://static.vecteezy.com/system/resources/previews/047/247/270/non_2x/sunny-drizzle-3d-illustration-png.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src =
        "https://static.vecteezy.com/system/resources/previews/040/502/043/large_2x/3d-illustration-day-png.png";
    }
  }
}
searchBtn.addEventListener("click", () => {
  checkweather(searchBox.value);
});

checkweather(city);
