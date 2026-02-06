import { useState } from "react";
import "./App.css";


function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      // Step 1: Get latitude & longitude from city name
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city.trim()
        )}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        setError("City not found");
        setWeather(null);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get weather using lat & lon
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        name,
        country,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });

      setError("");
    } catch (err) {
      setError("Failed to fetch weather data");
      setWeather(null);
    }
  };

  return (
   <div className="app-container">

      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

     {error && <p className="error">{error}</p>}


      {weather && (
        <div  className="weather-box">
          <h2>
            {weather.name}, {weather.country}
          </h2>
          <p>🌡 Temperature: {weather.temp} °C</p>
          <p>🌬 Wind Speed: {weather.wind} km/h</p>
        </div>
      )}
     <footer>
  Developed by <strong>Muhammad Abdullah</strong>
</footer>


    </div>
  );
 
}

export default App;
