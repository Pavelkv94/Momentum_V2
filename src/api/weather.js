const API_URL = "https://api.openweathermap.org/data/2.5/weather";

export class WeatherError extends Error {}

/**
 * Loads the current weather for a city from OpenWeatherMap.
 * Resolves with a normalized object, rejects with WeatherError and a user-facing message.
 */
export async function fetchWeather(city, apiKey, fetchImpl = fetch) {
  if (!apiKey) {
    throw new WeatherError("Weather is not configured (missing VITE_API_KEY)");
  }

  const params = new URLSearchParams({ q: city.trim(), lang: "en", units: "metric", appid: apiKey });

  let response;
  try {
    response = await fetchImpl(`${API_URL}?${params}`);
  } catch {
    throw new WeatherError("Weather service is unreachable");
  }

  if (response.status === 404) {
    throw new WeatherError("City not found");
  }
  if (!response.ok) {
    throw new WeatherError(`Weather service error (${response.status})`);
  }

  return normalizeWeather(await response.json());
}

export function normalizeWeather(data) {
  const condition = data.weather?.[0];

  return {
    temperature: Math.round(data.main.temp),
    humidity: data.main.humidity,
    // units=metric returns wind speed in m/s
    windKmh: Math.round(data.wind.speed * 3.6),
    description: condition?.description ?? "",
    iconUrl: condition ? `https://openweathermap.org/img/w/${condition.icon}.png` : null,
  };
}
