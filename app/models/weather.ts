export type TemperatureUnit = "celsius" | "fahrenheit";

export type WeatherIconCode = "sun" | "cloud" | "rain" | "storm" | "snow" | "fog";

export type LocationMatch = {
  country: string;
  latitude: number;
  longitude: number;
  name: string;
  region?: string;
};

export type WeatherSnapshot = {
  conditionLabel: string;
  humidityPercent: number;
  iconCode: WeatherIconCode;
  temperatureCelsius: number;
  temperatureFahrenheit: number;
  unitDefault: TemperatureUnit;
  windSpeedKph: number;
};

export type WeatherSearchResult = {
  current: WeatherSnapshot;
  fetchedAt: string;
  location: LocationMatch;
  locationLabel: string;
  query: string;
};

export type WeatherErrorResponse = {
  message: string;
};