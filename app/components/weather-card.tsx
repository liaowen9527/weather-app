import type { CSSProperties } from "react";

import type { TemperatureUnit, WeatherSearchResult } from "../models/weather";
import { WeatherIcon } from "../services/weather-icons";

type WeatherCardProps = {
  result: WeatherSearchResult;
  unit: TemperatureUnit;
};

export function WeatherCard({ result, unit }: WeatherCardProps) {
  const temperature = unit === "celsius" ? result.current.temperatureCelsius : result.current.temperatureFahrenheit;
  const unitLabel = unit === "celsius" ? "C" : "F";

  return (
    <section style={cardStyle}>
      <div style={headerStyle}>
        <div>
          <p style={eyebrowStyle}>Current Weather</p>
          <h2 style={headingStyle}>{result.locationLabel}</h2>
          <p style={subtleStyle}>Updated {new Date(result.fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <WeatherIcon code={result.current.iconCode} />
      </div>

      <div style={temperatureRowStyle}>
        <strong style={temperatureStyle}>{temperature.toFixed(1)}°{unitLabel}</strong>
        <span style={conditionBadgeStyle}>{result.current.conditionLabel}</span>
      </div>

      <div style={metricGridStyle}>
        <Metric label="Humidity" value={`${result.current.humidityPercent}%`} />
        <Metric label="Wind" value={`${result.current.windSpeedKph} km/h`} />
        <Metric label="Search" value={result.query} />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article style={metricCardStyle}>
      <p style={metricLabelStyle}>{label}</p>
      <strong style={metricValueStyle}>{value}</strong>
    </article>
  );
}

const cardStyle: CSSProperties = {
  background: "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(233,244,255,0.92))",
  border: "1px solid rgba(23, 48, 79, 0.1)",
  borderRadius: "28px",
  boxShadow: "0 24px 60px rgba(23, 48, 79, 0.16)",
  padding: "1.5rem"
};

const headerStyle: CSSProperties = {
  alignItems: "center",
  display: "flex",
  gap: "1rem",
  justifyContent: "space-between"
};

const eyebrowStyle: CSSProperties = {
  color: "#4a749b",
  fontSize: "0.82rem",
  letterSpacing: "0.16em",
  margin: 0,
  textTransform: "uppercase"
};

const headingStyle: CSSProperties = {
  fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
  lineHeight: 1.05,
  margin: "0.45rem 0 0.25rem"
};

const subtleStyle: CSSProperties = {
  color: "#53779d",
  margin: 0
};

const temperatureRowStyle: CSSProperties = {
  alignItems: "baseline",
  display: "flex",
  flexWrap: "wrap",
  gap: "0.75rem",
  marginTop: "1rem"
};

const temperatureStyle: CSSProperties = {
  fontSize: "clamp(2.6rem, 7vw, 4.8rem)",
  lineHeight: 1,
  letterSpacing: "-0.04em"
};

const conditionBadgeStyle: CSSProperties = {
  background: "rgba(23, 48, 79, 0.08)",
  borderRadius: "999px",
  color: "#17304f",
  display: "inline-flex",
  fontWeight: 600,
  padding: "0.45rem 0.9rem"
};

const metricGridStyle: CSSProperties = {
  display: "grid",
  gap: "0.9rem",
  gridTemplateColumns: "repeat(auto-fit, minmax(9rem, 1fr))",
  marginTop: "1.5rem"
};

const metricCardStyle: CSSProperties = {
  background: "rgba(255, 255, 255, 0.88)",
  border: "1px solid rgba(23, 48, 79, 0.08)",
  borderRadius: "18px",
  padding: "0.95rem 1rem"
};

const metricLabelStyle: CSSProperties = {
  color: "#5c7a99",
  fontSize: "0.85rem",
  margin: 0
};

const metricValueStyle: CSSProperties = {
  display: "block",
  fontSize: "1.2rem",
  marginTop: "0.3rem"
};