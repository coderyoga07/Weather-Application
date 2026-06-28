import { useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';
import { SearchBox } from '@/features/search/SearchBox';
import { FavoritesList } from '@/features/search/FavoritesList';
import { WeatherCard } from '@/features/weather/WeatherCard';
import { MetricGrid } from '@/features/weather/MetricGrid';
import { HourlyForecast } from '@/features/weather/HourlyForecast';
import { DailyForecast } from '@/features/weather/DailyForecast';
import { AnimatedBackground } from '@/components/animations/AnimatedBackground';
import { WeatherParticles } from '@/components/animations/WeatherParticles';
import { useLocationStore } from '@/store/location';
import { useWeatherStore } from '@/store/weather';
import { Toaster } from 'sonner';
import { useSettingsStore } from '@/store/settings';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Dashboard() {
  const { currentLocation } = useLocationStore();
  const { fetchWeather } = useWeatherStore();
  const { theme } = useSettingsStore();

  useEffect(() => {
    if (currentLocation) {
      fetchWeather(currentLocation.latitude, currentLocation.longitude);
    }
  }, []);

  return (
    <div className="min-h-screen font-sans antialiased pb-12 relative overflow-hidden">
      <AnimatedBackground />
      <WeatherParticles />
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <motion.div 
          className="flex flex-col gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.section variants={itemVariants} className="flex flex-col items-center justify-center gap-4 py-8">
            <h1 className="text-4xl font-bold tracking-tight text-center">
              Weather Dashboard
            </h1>
            <p className="text-muted-foreground text-center">
              Search for a city to get real-time weather information
            </p>
            <div className="w-full mt-4">
              <SearchBox />
              <FavoritesList />
            </div>
          </motion.section>

          <motion.section variants={itemVariants}>
            <WeatherCard />
          </motion.section>

          <motion.section variants={itemVariants}>
            <MetricGrid />
          </motion.section>

          <motion.section variants={itemVariants} className="flex flex-col lg:flex-row gap-6 mt-6">
            <div className="flex-1 lg:w-2/3">
              <HourlyForecast />
            </div>
            <div className="flex-1 lg:w-1/3">
              <DailyForecast />
            </div>
          </motion.section>
        </motion.div>
      </main>
      <Toaster theme={theme === 'dark' ? 'dark' : theme === 'light' ? 'light' : 'system'} position="bottom-right" />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}

export default App;
