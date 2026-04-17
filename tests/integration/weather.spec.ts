import { expect, test, type Page } from "@playwright/test";

const successPayload = {
  current: {
    conditionLabel: "Partly cloudy",
    humidityPercent: 67,
    iconCode: "cloud",
    temperatureCelsius: 18.4,
    temperatureFahrenheit: 65.1,
    unitDefault: "celsius",
    windSpeedKph: 13.8
  },
  fetchedAt: "2026-04-16T10:00:00.000Z",
  location: {
    country: "United Kingdom",
    latitude: 51.51,
    longitude: -0.13,
    name: "London",
    region: "England"
  },
  locationLabel: "London, England, United Kingdom",
  query: "London"
};

async function mockWeatherSuccess(page: Page) {
  await page.route("**/api/weather**", async (route) => {
    await route.fulfill({
      body: JSON.stringify(successPayload),
      contentType: "application/json",
      status: 200
    });
  });
}

test("searches for a city and shows the current weather card", async ({ page }) => {
  await mockWeatherSuccess(page);
  await page.goto("/");

  await page.getByLabel("City name").fill("London");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(
    page.getByRole("heading", { name: "London, England, United Kingdom" })
  ).toBeVisible();
  await expect(page.getByText("18.4°C")).toBeVisible();
  await expect(page.getByText("Partly cloudy")).toBeVisible();
  await expect(page.getByText("67%")).toBeVisible();
  await expect(page.getByText("13.8 km/h")).toBeVisible();
});

test("shows a clear error when a city cannot be found", async ({ page }) => {
  await page.route("**/api/weather**", async (route) => {
    await route.fulfill({
      body: JSON.stringify({ message: "We couldn't find that city. Try a more specific name." }),
      contentType: "application/json",
      status: 404
    });
  });

  await page.goto("/");

  await page.getByLabel("City name").fill("NotARealCity");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(
    page.getByText("We couldn't find that city. Try a more specific name.")
  ).toBeVisible();
  await expect(page.getByLabel("City name")).toBeVisible();
});

test("toggles between celsius and fahrenheit after a successful search", async ({ page }) => {
  await mockWeatherSuccess(page);
  await page.goto("/");

  await page.getByLabel("City name").fill("London");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(page.getByText("18.4°C")).toBeVisible();
  await page.getByRole("button", { name: "Fahrenheit" }).click();
  await expect(page.getByText("65.1°F")).toBeVisible();
  await page.getByRole("button", { name: "Celsius" }).click();
  await expect(page.getByText("18.4°C")).toBeVisible();
});

test("keeps the card usable on a mobile viewport", async ({ page }) => {
  await mockWeatherSuccess(page);
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/");

  await page.getByLabel("City name").fill("London");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(
    page.getByRole("heading", { name: "London, England, United Kingdom" })
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Fahrenheit" })).toBeVisible();
  await expect(page.getByText("13.8 km/h")).toBeVisible();
});