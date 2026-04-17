import type { CSSProperties, FormEvent } from "react";
import { useState } from "react";

import type { TemperatureUnit, WeatherErrorResponse, WeatherSearchResult } from "../models/weather";
import { WeatherCard } from "./weather-card";

type SearchStatus = "idle" | "loading" | "success" | "error";

export function WeatherSearch() {
  const [city, setCity] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<WeatherSearchResult | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<TemperatureUnit>("celsius");
  const [status, setStatus] = useState<SearchStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCity = city.trim();

    if (trimmedCity.length < 2) {
      setErrorMessage("Enter at least 2 characters for the city name.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    const response = await fetch(
      `/api/weather?city=${encodeURIComponent(trimmedCity)}&unit=${selectedUnit}`,
      {
        headers: {
          Accept: "application/json"
        }
      }
    );

    const payload = (await response.json()) as WeatherSearchResult | WeatherErrorResponse;

    if (!response.ok) {
      setResult(null);
      setErrorMessage((payload as WeatherErrorResponse).message);
      setStatus("error");
      return;
    }

    setResult(payload as WeatherSearchResult);
    setSelectedUnit((payload as WeatherSearchResult).current.unitDefault);
    setStatus("success");
  }

  return (
    <main style={pageStyle}>
      <section style={heroStyle}>
        <div style={heroCopyStyle}>
          <p style={heroEyebrowStyle}>City Weather Search</p>
          <h1 style={heroHeadingStyle}>Search any city and get the weather in one clean glance.</h1>
          <p style={heroBodyStyle}>
            Enter a city name to view current temperature, humidity, wind speed, and a matching icon. Switch between Celsius and Fahrenheit anytime.
          </p>
        </div>

        <section style={panelStyle}>
          <form onSubmit={handleSubmit} style={formStyle}>
            <label htmlFor="city-search" style={labelStyle}>City name</label>
            <div style={searchRowStyle}>
              <input
                id="city-search"
                name="city"
                onChange={(event) => setCity(event.target.value)}
                placeholder="Search for Beijing, Tokyo, London..."
                style={inputStyle}
                value={city}
              />
              <button style={searchButtonStyle} type="submit">
                {status === "loading" ? "Searching..." : "Search"}
              </button>
            </div>
          </form>

          <div aria-label="Temperature unit" role="group" style={toggleGroupStyle}>
            <UnitButton active={selectedUnit === "celsius"} label="Celsius" onClick={() => setSelectedUnit("celsius")} />
            <UnitButton active={selectedUnit === "fahrenheit"} label="Fahrenheit" onClick={() => setSelectedUnit("fahrenheit")} />
          </div>

          {errorMessage ? <p style={errorStyle}>{errorMessage}</p> : null}
          {!result && !errorMessage && status !== "loading" ? (
            <p style={hintStyle}>Try a city search to load the current weather card.</p>
          ) : null}
          {status === "loading" ? <p style={hintStyle}>Loading current weather...</p> : null}
          {result ? <WeatherCard result={result} unit={selectedUnit} /> : null}
        </section>
      </section>
    </main>
  );
}

function UnitButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...toggleButtonStyle,
        background: active ? "#17304f" : "rgba(23, 48, 79, 0.08)",
        color: active ? "#ffffff" : "#17304f"
      }}
      type="button"
    >
      {label}
    </button>
  );
}

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "clamp(1rem, 4vw, 2.5rem)"
};

const heroStyle: CSSProperties = {
  alignItems: "start",
  display: "grid",
  gap: "1.5rem",
  gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
  margin: "0 auto",
  maxWidth: "72rem"
};

const heroCopyStyle: CSSProperties = {
  padding: "clamp(1rem, 2vw, 1.5rem) 0"
};

const heroEyebrowStyle: CSSProperties = {
  color: "#3a78aa",
  fontSize: "0.82rem",
  letterSpacing: "0.18em",
  margin: 0,
  textTransform: "uppercase"
};

const heroHeadingStyle: CSSProperties = {
  fontSize: "clamp(2.6rem, 6vw, 5.3rem)",
  letterSpacing: "-0.05em",
  lineHeight: 0.96,
  margin: "0.75rem 0 1rem"
};

const heroBodyStyle: CSSProperties = {
  color: "#406585",
  fontSize: "1.05rem",
  lineHeight: 1.75,
  margin: 0,
  maxWidth: "34rem"
};

const panelStyle: CSSProperties = {
  backdropFilter: "blur(10px)",
  background: "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(233,244,255,0.9))",
  border: "1px solid rgba(23, 48, 79, 0.1)",
  borderRadius: "32px",
  boxShadow: "0 30px 80px rgba(23, 48, 79, 0.14)",
  padding: "clamp(1rem, 4vw, 2rem)"
};

const formStyle: CSSProperties = {
  display: "grid",
  gap: "0.8rem"
};

const labelStyle: CSSProperties = {
  fontWeight: 700
};

const searchRowStyle: CSSProperties = {
  display: "grid",
  gap: "0.8rem",
  gridTemplateColumns: "minmax(0, 1fr) auto"
};

const inputStyle: CSSProperties = {
  background: "rgba(255,255,255,0.92)",
  border: "1px solid rgba(23, 48, 79, 0.12)",
  borderRadius: "18px",
  boxSizing: "border-box",
  font: "inherit",
  minWidth: 0,
  padding: "0.95rem 1rem",
  width: "100%"
};

const searchButtonStyle: CSSProperties = {
  background: "linear-gradient(135deg, #1d5f99, #17304f)",
  border: "none",
  borderRadius: "18px",
  color: "#ffffff",
  cursor: "pointer",
  font: "inherit",
  fontWeight: 700,
  padding: "0.95rem 1.25rem"
};

const toggleGroupStyle: CSSProperties = {
  display: "inline-flex",
  flexWrap: "wrap",
  gap: "0.75rem",
  margin: "1rem 0 1.1rem"
};

const toggleButtonStyle: CSSProperties = {
  border: "none",
  borderRadius: "999px",
  cursor: "pointer",
  font: "inherit",
  fontWeight: 700,
  padding: "0.7rem 1rem"
};

const errorStyle: CSSProperties = {
  background: "rgba(216, 90, 58, 0.1)",
  border: "1px solid rgba(216, 90, 58, 0.16)",
  borderRadius: "16px",
  color: "#aa432c",
  margin: "0 0 1rem",
  padding: "0.9rem 1rem"
};

const hintStyle: CSSProperties = {
  color: "#5a7898",
  lineHeight: 1.6,
  marginTop: 0
};