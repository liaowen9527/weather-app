import { describe, expect, it } from "vitest";

import {
  convertCelsiusToFahrenheit,
  formatLocationLabel,
  mapWeatherCode,
  normalizeWeatherResult
} from "../../app/services/weather.server";

describe("weather service helpers", () => {
  it("converts celsius to fahrenheit", () => {
    expect(convertCelsiusToFahrenheit(0)).toBe(32);
    expect(convertCelsiusToFahrenheit(21.5)).toBe(70.7);
  });

  it("maps known weather codes to labels and icons", () => {
    expect(mapWeatherCode(0)).toEqual({ iconCode: "sun", label: "Clear sky" });
    expect(mapWeatherCode(95)).toEqual({ iconCode: "storm", label: "Thunderstorm" });
    expect(mapWeatherCode(undefined)).toEqual({
      iconCode: "cloud",
      label: "Unknown conditions"
    });
  });

  it("normalizes weather search results", () => {
    const result = normalizeWeatherResult(
      "Shanghai",
      {
        country: "China",
        latitude: 31.23,
        longitude: 121.47,
        name: "Shanghai",
        region: "Shanghai"
      },
      {
        relative_humidity_2m: 68,
        temperature_2m: 24.3,
        weather_code: 2,
        wind_speed_10m: 18.4
      }
    );

    expect(result.query).toBe("Shanghai");
    expect(result.locationLabel).toBe(formatLocationLabel(result.location));
    expect(result.current.temperatureFahrenheit).toBe(75.7);
    expect(result.current.iconCode).toBe("cloud");
    expect(result.current.conditionLabel).toBe("Partly cloudy");
  });
});