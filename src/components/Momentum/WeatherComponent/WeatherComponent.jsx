import { useEffect, useRef, useState } from "react";
import { fetchWeather } from "../../../api/weather";
import "./WeatherComponent.scss";

const PLACEHOLDER = "[Enter City]";

const WeatherComponent = () => {
  const [city, setCity] = useState(PLACEHOLDER);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [inputFocusStyle, setInputFocusStyle] = useState({});
  const lastRequest = useRef(0);

  const loadWeather = async (cityName) => {
    const requestId = ++lastRequest.current;

    try {
      const data = await fetchWeather(cityName, import.meta.env.VITE_API_KEY);
      // ignore responses that arrive after a newer request was started
      if (requestId !== lastRequest.current) return;

      setWeather(data);
      setError("");
      localStorage.setItem("city", cityName.trim());
    } catch (e) {
      if (requestId !== lastRequest.current) return;

      setWeather(null);
      setError(e.message);
    }
  };

  useEffect(() => {
    const savedCity = localStorage.getItem("city");
    if (savedCity) {
      setCity(savedCity);
      loadWeather(savedCity);
    }
  }, []);

  const onFocusCity = () => {
    setInputFocusStyle({ borderColor: "white" });
  };

  const onBlurCity = () => {
    const trimmed = city.trim();
    if (trimmed === "") {
      setCity(PLACEHOLDER);
    } else if (trimmed !== PLACEHOLDER) {
      loadWeather(trimmed);
    }
    setInputFocusStyle({});
  };

  const onKeyDown = (e) => {
    // blurring triggers onBlurCity, which loads the weather
    if (e.key === "Enter") {
      e.currentTarget.blur();
    }
  };

  return (
    <div className="weather-wrapper">
      <div className="city">
        {weather?.iconUrl && <img src={weather.iconUrl} alt={weather.description || "weather icon"} width={50} />}
        <input
          value={city}
          onChange={(e) => setCity(e.currentTarget.value)}
          onBlur={onBlurCity}
          onFocus={onFocusCity}
          onKeyDown={onKeyDown}
          style={inputFocusStyle}
          aria-label="City"
        />
      </div>

      {error && <div className="weather-error">{error}</div>}

      {weather && (
        <div className="weather-info">
          <div className="temperature">{weather.temperature}°C</div>
          <div className="weather-humidity">Humidity: {weather.humidity} %</div>
          <div className="weather-wind">Wind: {weather.windKmh} km/h</div>
        </div>
      )}
    </div>
  );
};

export default WeatherComponent;
