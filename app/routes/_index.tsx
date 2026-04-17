import type { MetaFunction } from "@remix-run/node";

import { WeatherSearch } from "../components/weather-search";

export const meta: MetaFunction = () => {
  return [
    { title: "Weather Search" },
    {
      content: "Search by city to view current weather, humidity, wind speed, and switch temperature units.",
      name: "description"
    }
  ];
};

export default function IndexRoute() {
  return <WeatherSearch />;
}


