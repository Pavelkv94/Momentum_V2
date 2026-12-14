import { describe, expect, it, vi } from "vitest";
import { fetchWeather, normalizeWeather, WeatherError } from "./weather";

const payload = {
  main: { temp: 3.6, humidity: 81 },
  wind: { speed: 5 },
  weather: [{ icon: "04d", description: "broken clouds" }],
};

const respond = (status, body = {}) => vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe("normalizeWeather", () => {
  it("rounds temperature and converts wind from m/s to km/h", () => {
    expect(normalizeWeather(payload)).toEqual({
      temperature: 4,
      humidity: 81,
      windKmh: 18,
      description: "broken clouds",
      iconUrl: "https://openweathermap.org/img/w/04d.png",
    });
  });

  it("tolerates a missing weather condition", () => {
    const result = normalizeWeather({ ...payload, weather: [] });
    expect(result.iconUrl).toBeNull();
    expect(result.description).toBe("");
  });
});

describe("fetchWeather", () => {
  it("builds an encoded metric request and normalizes the response", async () => {
    const fetchImpl = respond(200, payload);

    const result = await fetchWeather("  São Paulo ", "KEY", fetchImpl);

    const url = new URL(fetchImpl.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe("https://api.openweathermap.org/data/2.5/weather");
    expect(Object.fromEntries(url.searchParams)).toEqual({ q: "São Paulo", lang: "en", units: "metric", appid: "KEY" });
    expect(result.windKmh).toBe(18);
  });

  it("does not call the API without a key", async () => {
    const fetchImpl = vi.fn();
    await expect(fetchWeather("Paris", undefined, fetchImpl)).rejects.toThrow(/missing VITE_API_KEY/);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it.each([
    [404, "City not found"],
    [401, "Weather service error (401)"],
    [503, "Weather service error (503)"],
  ])("maps HTTP %i to a user-facing error", async (status, message) => {
    const error = await fetchWeather("Paris", "KEY", respond(status)).catch((e) => e);
    expect(error).toBeInstanceOf(WeatherError);
    expect(error.message).toBe(message);
  });

  it("reports network failures", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(fetchWeather("Paris", "KEY", fetchImpl)).rejects.toThrow("Weather service is unreachable");
  });
});
