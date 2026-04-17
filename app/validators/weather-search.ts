import { z } from "zod";

export const temperatureUnitSchema = z.enum(["celsius", "fahrenheit"]);

export const weatherSearchQuerySchema = z.object({
  city: z.string().trim().min(2, "Enter at least 2 characters for the city name."),
  unit: temperatureUnitSchema.default("celsius")
});

export type TemperatureUnitInput = z.infer<typeof temperatureUnitSchema>;
export type WeatherSearchQuery = z.infer<typeof weatherSearchQuerySchema>;