import { 
  Sun, Moon, Cloud, CloudSun, CloudMoon, 
  CloudRain, CloudLightning, Snowflake, CloudFog 
} from 'lucide-react';

export function getWeatherIcon(code: number, isDay: number) {
  // WMO Weather interpretation codes (WW)
  switch (true) {
    case (code === 0):
      return isDay ? Sun : Moon;
    case (code === 1 || code === 2):
      return isDay ? CloudSun : CloudMoon;
    case (code === 3):
      return Cloud;
    case (code >= 45 && code <= 48):
      return CloudFog;
    case (code >= 51 && code <= 67): // Drizzle & Rain
    case (code >= 80 && code <= 82): // Rain showers
      return CloudRain;
    case (code >= 71 && code <= 77): // Snow
    case (code >= 85 && code <= 86): // Snow showers
      return Snowflake;
    case (code >= 95 && code <= 99): // Thunderstorm
      return CloudLightning;
    default:
      return isDay ? Sun : Moon;
  }
}

export function getWeatherCondition(code: number): string {
  switch (true) {
    case (code === 0): return "Clear sky";
    case (code === 1): return "Mainly clear";
    case (code === 2): return "Partly cloudy";
    case (code === 3): return "Overcast";
    case (code === 45 || code === 48): return "Fog";
    case (code >= 51 && code <= 55): return "Drizzle";
    case (code >= 61 && code <= 65): return "Rain";
    case (code >= 71 && code <= 75): return "Snowfall";
    case (code >= 80 && code <= 82): return "Rain showers";
    case (code >= 95 && code <= 99): return "Thunderstorm";
    default: return "Unknown";
  }
}

export function convertTemperature(tempC: number, unit: 'celsius' | 'fahrenheit'): number {
  if (unit === 'fahrenheit') {
    return (tempC * 9/5) + 32;
  }
  return tempC;
}

export function convertWindSpeed(speedKmh: number, unit: 'kmh' | 'mph'): number {
  if (unit === 'mph') {
    return speedKmh * 0.621371;
  }
  return speedKmh;
}
