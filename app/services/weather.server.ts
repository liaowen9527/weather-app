import type {
  LocationMatch,
  TemperatureUnit,
  WeatherIconCode,
  WeatherSearchResult
} from "../models/weather";

type GeocodingResponse = {
  results?: Array<{
    admin1?: string;
    country: string;
    latitude: number;
    longitude: number;
    name: string;
  }>;
};

type CurrentWeatherResponse = {
  current?: {
    relative_humidity_2m?: number;
    temperature_2m?: number;
    weather_code?: number;
    wind_speed_10m?: number;
  };
};

export class WeatherServiceError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "WeatherServiceError";
    this.status = status;
  }
}

const weatherCodeMap: Record<number, { iconCode: WeatherIconCode; label: string }> = {
  0: { iconCode: "sun", label: "Clear sky" },
  1: { iconCode: "sun", label: "Mainly clear" },
  2: { iconCode: "cloud", label: "Partly cloudy" },
  3: { iconCode: "cloud", label: "Overcast" },
  45: { iconCode: "fog", label: "Fog" },
  48: { iconCode: "fog", label: "Depositing rime fog" },
  51: { iconCode: "rain", label: "Light drizzle" },
  53: { iconCode: "rain", label: "Moderate drizzle" },
  55: { iconCode: "rain", label: "Dense drizzle" },
  56: { iconCode: "rain", label: "Light freezing drizzle" },
  57: { iconCode: "rain", label: "Dense freezing drizzle" },
  61: { iconCode: "rain", label: "Slight rain" },
  63: { iconCode: "rain", label: "Moderate rain" },
  65: { iconCode: "rain", label: "Heavy rain" },
  66: { iconCode: "rain", label: "Light freezing rain" },
  67: { iconCode: "rain", label: "Heavy freezing rain" },
  71: { iconCode: "snow", label: "Slight snow" },
  73: { iconCode: "snow", label: "Moderate snow" },
  75: { iconCode: "snow", label: "Heavy snow" },
  77: { iconCode: "snow", label: "Snow grains" },
  80: { iconCode: "rain", label: "Slight rain showers" },
  81: { iconCode: "rain", label: "Moderate rain showers" },
  82: { iconCode: "rain", label: "Violent rain showers" },
  85: { iconCode: "snow", label: "Slight snow showers" },
  86: { iconCode: "snow", label: "Heavy snow showers" },
  95: { iconCode: "storm", label: "Thunderstorm" },
  96: { iconCode: "storm", label: "Thunderstorm with slight hail" },
  99: { iconCode: "storm", label: "Thunderstorm with heavy hail" }
};

export function convertCelsiusToFahrenheit(value: number) {
  return Number(((value * 9) / 5 + 32).toFixed(1));
}

export function mapWeatherCode(code: number | undefined) {
  if (typeof code !== "number") {
    return { iconCode: "cloud" as const, label: "Unknown conditions" };
  }

  return weatherCodeMap[code] ?? { iconCode: "cloud" as const, label: "Unknown conditions" };
}

export function formatLocationLabel(location: LocationMatch) {
  const regionPart = location.region ? `${location.region}, ` : "";
  return `${location.name}, ${regionPart}${location.country}`;
}

export function normalizeWeatherResult(
  query: string,
  location: LocationMatch,
  payload: Required<NonNullable<CurrentWeatherResponse["current"]>>,
  unitDefault: TemperatureUnit = "celsius"
): WeatherSearchResult {
  const condition = mapWeatherCode(payload.weather_code);

  return {
    current: {
      conditionLabel: condition.label,
      humidityPercent: payload.relative_humidity_2m,
      iconCode: condition.iconCode,
      temperatureCelsius: Number(payload.temperature_2m.toFixed(1)),
      temperatureFahrenheit: convertCelsiusToFahrenheit(payload.temperature_2m),
      unitDefault,
      windSpeedKph: Number(payload.wind_speed_10m.toFixed(1))
    },
    fetchedAt: new Date().toISOString(),
    location,
    locationLabel: formatLocationLabel(location),
    query
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new WeatherServiceError("Weather provider is unavailable right now.", 502);
  }

  return (await response.json()) as T;
}

async function findCity(city: string): Promise<LocationMatch> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", city);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const payload = await fetchJson<GeocodingResponse>(url.toString());
  const match = payload.results?.[0];

  if (!match) {
    throw new WeatherServiceError("We couldn't find that city. Try a more specific name.", 404);
  }

  return {
    country: match.country,
    latitude: match.latitude,
    longitude: match.longitude,
    name: match.name,
    region: match.admin1
  };
}

async function fetchCurrentWeather(location: LocationMatch) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(location.latitude));
  url.searchParams.set("longitude", String(location.longitude));
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code"
  );
  url.searchParams.set("timezone", "auto");

  const payload = await fetchJson<CurrentWeatherResponse>(url.toString());

  if (
    typeof payload.current?.temperature_2m !== "number" ||
    typeof payload.current?.relative_humidity_2m !== "number" ||
    typeof payload.current?.wind_speed_10m !== "number"
  ) {
    throw new WeatherServiceError("Current weather is unavailable for that city right now.", 502);
  }

  return {
    relative_humidity_2m: payload.current.relative_humidity_2m,
    temperature_2m: payload.current.temperature_2m,
    weather_code: payload.current.weather_code ?? 2,
    wind_speed_10m: payload.current.wind_speed_10m
  };
}

export async function searchWeatherByCity(city: string, unitDefault: TemperatureUnit = "celsius") {
  const location = await findCity(city);
  const current = await fetchCurrentWeather(location);
  return normalizeWeatherResult(city, location, current, unitDefault);
}