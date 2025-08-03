const form = document.getElementById("weather‑form");
const cityInput = document.getElementById("city");
const errorDiv = document.getElementById("error");

const locationDiv = document.getElementById("location");
const localtimeDiv = document.getElementById("localtime");
const iconImg = document.getElementById("icon");
const tempDiv = document.getElementById("temp");
const conditionDiv = document.getElementById("condition");
const humiditySpan = document.getElementById("humidity");
const windSpan = document.getElementById("wind");

/** Your WeatherAPI key */
const API_KEY = "f33aba8d93ae472985a90302250308";

// Function to get weather data
async function fetchWeather(city) {
  const endpoint = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;
  try {
    const resp = await fetch(endpoint, { mode: "cors" });
    if (!resp.ok) {
      const err = await resp.json();
      throw new Error(err.error?.message || resp.statusText);
    }
    return await resp.json();
  } catch (err) {
    throw err;
  }
}

// Function to display the data or an error
function display(data) {
  locationDiv.textContent = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
  localtimeDiv.textContent = `As of local time: ${data.location.localtime}`;
  const c = data.current;
  iconImg.src = "https:" + c.condition.icon;
  iconImg.alt = c.condition.text;
  tempDiv.textContent = `${c.temp_c}°C (${c.temp_f}°F)`;
  conditionDiv.textContent = c.condition.text;
  humiditySpan.textContent = c.humidity;
  windSpan.textContent = c.wind_kph;

  errorDiv.textContent = "";
}

// Form submit handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  // Clear old data
  locationDiv.textContent = localtimeDiv.textContent = "";
  tempDiv.textContent = conditionDiv.textContent = "";
  iconImg.src = "";
  humiditySpan.textContent = windSpan.textContent = "";
  errorDiv.textContent = "Loading…";

  try {
    const data = await fetchWeather(city);
    display(data);
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});

// On first load: show London
form.dispatchEvent(new Event("submit"));
