import { useEffect, useState } from 'react';
import { useWeatherStore } from '@/store/weather';
import { motion } from 'framer-motion';

export function WeatherParticles() {
  const { weatherData } = useWeatherStore();
  const [particles, setParticles] = useState<{ id: number; left: number; delay: number; duration: number }[]>([]);

  const code = weatherData?.current.weather_code ?? 0;
  
  const isRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95);
  const isSnow = (code >= 71 && code <= 77) || (code >= 85 && code <= 86);

  useEffect(() => {
    if (!isRain && !isSnow) {
      setParticles([]);
      return;
    }

    const count = isRain ? 100 : 50; // more drops for rain, fewer for snow
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage across screen
      delay: Math.random() * 2, // animation delay
      duration: isRain ? 0.5 + Math.random() * 0.5 : 3 + Math.random() * 2, // speed
    }));

    setParticles(newParticles);
  }, [isRain, isSnow]);

  if (!isRain && !isSnow) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute top-0 ${isRain ? 'w-0.5 h-4 bg-blue-300/60 rounded-full' : 'w-2 h-2 bg-white/80 rounded-full'}`}
          style={{ left: `${p.left}%` }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: '100vh', opacity: [0, 1, 1, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
