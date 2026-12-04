import { useState, useEffect } from 'react';
import axios from 'axios';

const CITY_COORDS = {
  Kathmandu: { lat: 27.7172, lon: 85.3240 },
  Lalitpur: { lat: 27.6644, lon: 85.3188 },
  Pokhara: { lat: 28.2096, lon: 83.9856 },
  Bhaktapur: { lat: 27.6710, lon: 85.4298 },
  Biratnagar: { lat: 26.4525, lon: 87.2718 },
};

// Optional: Paste your OpenWeatherMap API key here. If left blank, it automatically uses Open-Meteo (no key needed).
const OPENWEATHER_API_KEY = '';

const getWeatherDescription = (code) => {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    95: 'Thunderstorm',
  };
  return descriptions[code] || 'Clear conditions';
};

export default function Home() {
  const [city, setCity] = useState('Lalitpur');
  const [unit, setUnit] = useState('metric'); // 'metric' = °C, 'imperial' = °F
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError('');

      try {
        if (OPENWEATHER_API_KEY.trim() !== '') {
          // Use OpenWeatherMap if API key is provided
          const res = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${OPENWEATHER_API_KEY}`
          );
          const data = res.data;
          setWeather({
            temp: data.main.temp,
            feelsLike: data.main.feels_like,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            pressure: data.main.pressure,
            visibility: (data.visibility / 1000).toFixed(1),
            description: data.weather[0].description,
          });
        } else {
          // Instant working fallback using Open-Meteo (no API key required)
          const { lat, lon } = CITY_COORDS[city];
          const tempUnit = unit === 'metric' ? 'celsius' : 'fahrenheit';
          const windUnit = unit === 'metric' ? 'ms' : 'mph';

          const res = await axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m&hourly=visibility&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}`
          );

          const current = res.data.current;
          const visibilityMeters = res.data.hourly?.visibility?.[0] ?? 10000;

          setWeather({
            temp: current.temperature_2m,
            feelsLike: current.apparent_temperature,
            humidity: current.relative_humidity_2m,
            windSpeed: current.wind_speed_10m,
            pressure: Math.round(current.surface_pressure),
            visibility: (visibilityMeters / 1000).toFixed(1),
            description: getWeatherDescription(current.weather_code),
          });
        }
      } catch (err) {
        setError('Unable to fetch weather data. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, unit]);

  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnitLabel = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="page-container">
      <div className="card weather-card">
        <div className="weather-header">
          <div>
            <h1>Weather Dashboard</h1>
            <p className="subtitle">Real-time meteorological updates</p>
          </div>

          <div className="controls-group">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="select-control"
              aria-label="Select City"
            >
              {Object.keys(CITY_COORDS).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="select-control"
              aria-label="Select Temperature Unit"
            >
              <option value="metric">°C</option>
              <option value="imperial">°F</option>
            </select>
          </div>
        </div>

        {loading && <p className="status-msg">Fetching live forecast for {city}...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && weather && (
          <>
            <div className="temp-hero">
              <span className="temp-value">
                {weather.temp.toFixed(2)} {unitSymbol}
              </span>
              <span className="weather-desc">{weather.description}</span>
            </div>

            <div className="metrics-grid">
              <div className="metric-box">
                <span className="metric-label">Feels Like</span>
                <span className="metric-val">
                  {weather.feelsLike.toFixed(1)} {unitSymbol}
                </span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Humidity</span>
                <span className="metric-val">{weather.humidity}%</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Wind Speed</span>
                <span className="metric-val">
                  {weather.windSpeed} {windUnitLabel}
                </span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Pressure</span>
                <span className="metric-val">{weather.pressure} hPa</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Visibility</span>
                <span className="metric-val">{weather.visibility} km</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}