# Data Model: City Weather Search

## SearchRequest

- `cityName`: user-entered city text
- Validation:
  - required
  - trimmed
  - minimum 2 visible characters

## LocationMatch

- `name`: resolved city name
- `region`: administrative region or state when available
- `country`: country name
- `latitude`: coordinate used for weather lookup
- `longitude`: coordinate used for weather lookup

## WeatherSnapshot

- `locationLabel`: combined display label for the selected city
- `conditionLabel`: human-readable weather condition
- `iconCode`: UI icon identifier for the condition
- `temperatureCelsius`: numeric Celsius value
- `temperatureFahrenheit`: numeric Fahrenheit value
- `humidityPercent`: numeric humidity value
- `windSpeedKph`: numeric wind speed value
- `unitDefault`: default display unit on initial render

## WeatherSearchResult

- `query`: original search text
- `location`: selected `LocationMatch`
- `current`: `WeatherSnapshot`
- `fetchedAt`: timestamp for freshness messaging

## WeatherSearchState

- `status`: `idle | loading | success | error`
- `message`: optional user-facing status or error text
- `result`: optional `WeatherSearchResult`
- `selectedUnit`: `celsius | fahrenheit`