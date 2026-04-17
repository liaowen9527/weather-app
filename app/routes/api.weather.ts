import { json, type LoaderFunctionArgs } from "@remix-run/node";
import { ZodError } from "zod";

import type { WeatherErrorResponse } from "../models/weather";
import { searchWeatherByCity, WeatherServiceError } from "../services/weather.server";
import { weatherSearchQuerySchema } from "../validators/weather-search";

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);

  try {
    const query = weatherSearchQuerySchema.parse({
      city: url.searchParams.get("city") ?? "",
      unit: url.searchParams.get("unit") ?? undefined
    });
    const result = await searchWeatherByCity(query.city, query.unit);
    return json(result);
  } catch (error) {
    if (error instanceof ZodError) {
      return json<WeatherErrorResponse>(
        { message: error.issues[0]?.message ?? "Invalid weather search request." },
        { status: 400 }
      );
    }

    if (error instanceof WeatherServiceError) {
      return json<WeatherErrorResponse>({ message: error.message }, { status: error.status });
    }

    return json<WeatherErrorResponse>(
      { message: "Unexpected weather search failure." },
      { status: 500 }
    );
  }
}