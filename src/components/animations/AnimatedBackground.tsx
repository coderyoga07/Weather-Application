import { motion } from 'framer-motion';
import { useWeatherStore } from '@/store/weather';
import { useSettingsStore } from '@/store/settings';

const getGradient = (weatherCode: number, isDay: number, theme: string) => {
  if (theme === 'dark') {
    return 'linear-gradient(to bottom right, #0f172a, #020617)'; // default dark
  }

  // Clear/Mainly Clear
  if (weatherCode <= 1) {
    return isDay
      ? 'linear-gradient(to bottom right, #38bdf8, #0ea5e9)' // Sunny blue
      : 'linear-gradient(to bottom right, #1e1b4b, #0f172a)'; // Night sky
  }
  
  // Cloudy
  if (weatherCode >= 2 && weatherCode <= 3) {
    return isDay
      ? 'linear-gradient(to bottom right, #94a3b8, #64748b)' // Grayish blue
      : 'linear-gradient(to bottom right, #334155, #1e293b)';
  }

  // Fog/Drizzle/Rain
  if ((weatherCode >= 45 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    return 'linear-gradient(to bottom right, #475569, #334155)'; // Rainy gray
  }

  // Snow
  if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) {
    return isDay
      ? 'linear-gradient(to bottom right, #e2e8f0, #cbd5e1)' // Snowy white/gray
      : 'linear-gradient(to bottom right, #1e293b, #0f172a)';
  }

  // Thunderstorm
  if (weatherCode >= 95) {
    return 'linear-gradient(to bottom right, #1e293b, #020617)'; // Dark storm
  }

  return 'linear-gradient(to bottom right, var(--background), var(--background))';
};

export function AnimatedBackground() {
  const { weatherData } = useWeatherStore();
  const { theme } = useSettingsStore();

  const code = weatherData?.current.weather_code ?? 0;
  const isDay = weatherData?.current.is_day ?? 1;

  const gradient = getGradient(code, isDay, theme);

  return (
    <motion.div
      className="fixed inset-0 -z-20 transition-colors duration-1000"
      initial={{ background: gradient }}
      animate={{ background: gradient }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  );
}
