const wrapper = document.querySelector("#weatherResult");

async function getWeather() {
  const apiKey = "905ab7068aa7414c800112023251402";
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city");
    return;
  }

  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1&aqi=no`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      alert(data.error.message);
      return;
    }

    const icon = data.current.condition.icon;
    const temp = data.current.temp_c;
    const condition = data.current.condition.text;
    const location = data.location.name;
    const max = data.forecast.forecastday[0].day.maxtemp_c;
    const min = data.forecast.forecastday[0].day.mintemp_c;

    wrapper.innerHTML = `
      <img class="icon" src="https:${icon}">
      <div class="temp">${temp}°</div>
      <div class="city-name">${location}</div>
      <div class="minmax">Max: ${max}°  Min: ${min}°</div>
      <p>${condition}</p>
    `;
  } catch (error) {
    console.error(error);
    alert("Ошибка загрузки погоды");
  }
}
