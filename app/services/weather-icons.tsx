import type { CSSProperties } from "react";

import type { WeatherIconCode } from "../models/weather";

type WeatherIconProps = {
  code: WeatherIconCode;
  size?: number;
};

const iconStroke = "#17304f";

export function WeatherIcon({ code, size = 96 }: WeatherIconProps) {
  const wrapperStyle: CSSProperties = {
    alignItems: "center",
    display: "inline-flex",
    height: size,
    justifyContent: "center",
    width: size
  };

  if (code === "sun") {
    return (
      <span aria-label="Sunny" role="img" style={wrapperStyle}>
        <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
          <circle cx="48" cy="48" fill="#f8b84e" r="18" stroke={iconStroke} strokeWidth="4" />
          {[[48, 8, 48, 22], [48, 74, 48, 88], [8, 48, 22, 48], [74, 48, 88, 48], [20, 20, 30, 30], [66, 66, 76, 76], [20, 76, 30, 66], [66, 30, 76, 20]].map((ray) => (
            <line key={ray.join("-")} stroke={iconStroke} strokeLinecap="round" strokeWidth="4" x1={ray[0]} x2={ray[2]} y1={ray[1]} y2={ray[3]} />
          ))}
        </svg>
      </span>
    );
  }

  if (code === "rain") {
    return (
      <span aria-label="Rain" role="img" style={wrapperStyle}>
        <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
          <path d="M28 58c-10 0-18-7-18-17s8-18 18-18c2 0 4 0 6 1 3-8 11-14 20-14 12 0 22 9 24 21 8 1 14 8 14 16 0 9-7 16-16 16H28Z" fill="#d9e6f4" stroke={iconStroke} strokeWidth="4" />
          <path d="M34 68l-6 12" stroke="#2b8de0" strokeLinecap="round" strokeWidth="5" />
          <path d="M52 68l-6 12" stroke="#2b8de0" strokeLinecap="round" strokeWidth="5" />
          <path d="M70 68l-6 12" stroke="#2b8de0" strokeLinecap="round" strokeWidth="5" />
        </svg>
      </span>
    );
  }

  if (code === "storm") {
    return (
      <span aria-label="Storm" role="img" style={wrapperStyle}>
        <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
          <path d="M28 58c-10 0-18-7-18-17s8-18 18-18c2 0 4 0 6 1 3-8 11-14 20-14 12 0 22 9 24 21 8 1 14 8 14 16 0 9-7 16-16 16H28Z" fill="#d9e6f4" stroke={iconStroke} strokeWidth="4" />
          <path d="M48 64h10L48 86h6" stroke="#f0a92e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
        </svg>
      </span>
    );
  }

  if (code === "snow") {
    return (
      <span aria-label="Snow" role="img" style={wrapperStyle}>
        <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
          <path d="M28 58c-10 0-18-7-18-17s8-18 18-18c2 0 4 0 6 1 3-8 11-14 20-14 12 0 22 9 24 21 8 1 14 8 14 16 0 9-7 16-16 16H28Z" fill="#edf6ff" stroke={iconStroke} strokeWidth="4" />
          <path d="M34 72h12M40 66v12M56 72h12M62 66v12" stroke="#76a9e0" strokeLinecap="round" strokeWidth="4" />
        </svg>
      </span>
    );
  }

  if (code === "fog") {
    return (
      <span aria-label="Fog" role="img" style={wrapperStyle}>
        <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
          <path d="M28 54c-10 0-18-7-18-17s8-18 18-18c2 0 4 0 6 1 3-8 11-14 20-14 12 0 22 9 24 21 8 1 14 8 14 16 0 9-7 16-16 16H28Z" fill="#e6eef6" stroke={iconStroke} strokeWidth="4" />
          <path d="M18 70h60M24 80h48" stroke="#7e98b7" strokeLinecap="round" strokeWidth="5" />
        </svg>
      </span>
    );
  }

  return (
    <span aria-label="Cloudy" role="img" style={wrapperStyle}>
      <svg fill="none" height={size} viewBox="0 0 96 96" width={size}>
        <path d="M28 58c-10 0-18-7-18-17s8-18 18-18c2 0 4 0 6 1 3-8 11-14 20-14 12 0 22 9 24 21 8 1 14 8 14 16 0 9-7 16-16 16H28Z" fill="#d9e6f4" stroke={iconStroke} strokeWidth="4" />
      </svg>
    </span>
  );
}