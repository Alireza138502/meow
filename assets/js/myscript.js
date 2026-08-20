const API_KEY = "73ce23b7b1c543e5b72160846261908        ";

async function searchWeather() {
  let city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    document.getElementById("error").innerText = "ye esmi bede";

    return;
  }

  document.getElementById("error").innerText = "";

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&lang=fa`;

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error.message);
    }

    document.getElementById("cityName").innerText = data.location.name;

    document.getElementById("temperature").innerText = data.current.temp_c;

    document.getElementById("description").innerText =
      data.current.condition.text;

    document.getElementById("humidity").innerText = data.current.humidity;

    document.getElementById("wind").innerText = data.current.wind_kph;
  } catch (error) {
    console.log(error);

    document.getElementById("error").innerText = "";
  }
}
