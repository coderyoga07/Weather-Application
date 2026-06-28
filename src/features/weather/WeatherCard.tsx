import { useWeatherStore } from '@/store/weather';
import { useLocationStore } from '@/store/location';
import { useSettingsStore } from '@/store/settings';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getWeatherIcon, getWeatherCondition, convertTemperature } from '@/lib/weather-utils';
import { format } from 'date-fns';

import { motion } from 'framer-motion';

import { Heart, WifiOff } from 'lucide-react';
import { toast } from 'sonner';
import { useOffline } from '@/hooks/useOffline';

export function WeatherCard() {
  const { weatherData, isLoading, error } = useWeatherStore();
  const { currentLocation, addFavorite, removeFavorite, isFavorite } = useLocationStore();
  const { tempUnit } = useSettingsStore();
  const isOffline = useOffline();

  if (isLoading) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  if (error) {
    return (
      <Card className="border-destructive">
        <CardContent className="pt-6 flex flex-col items-center">
          <p className="text-destructive font-medium text-center">{error}</p>
          {isOffline && (
            <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1">
              <WifiOff className="w-4 h-4" /> Please check your internet connection.
            </p>
          )}
        </CardContent>
      </Card>
    );
  }

  if (!weatherData || !currentLocation) {
    return (
      <Card className="bg-card/80 backdrop-blur-sm">
        <CardContent className="pt-6 text-center text-muted-foreground">
          {isOffline ? (
            <span className="flex items-center justify-center gap-2">
              <WifiOff className="w-4 h-4" /> You are offline. Search is disabled.
            </span>
          ) : (
            "Search for a city to see the weather."
          )}
        </CardContent>
      </Card>
    );
  }

  const { current } = weatherData;
  const temp = convertTemperature(current.temperature_2m, tempUnit);
  const feelsLike = convertTemperature(current.apparent_temperature, tempUnit);
  
  const Icon = getWeatherIcon(current.weather_code, current.is_day);
  const condition = getWeatherCondition(current.weather_code);
  const isFav = isFavorite(currentLocation.latitude, currentLocation.longitude);

  const toggleFavorite = () => {
    if (isFav) {
      removeFavorite(currentLocation.latitude, currentLocation.longitude);
      toast.info(`${currentLocation.name} removed from favorites`);
    } else {
      addFavorite(currentLocation);
      toast.success(`${currentLocation.name} added to favorites`);
    }
  };

  return (
    <div className="transition-transform duration-300 hover:scale-[1.01] rounded-xl relative">
      {isOffline && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-amber-500/90 text-amber-950 text-xs font-semibold px-3 py-0.5 rounded-full backdrop-blur-md shadow-sm flex items-center gap-1">
          <WifiOff className="w-3 h-3" /> Showing cached data
        </div>
      )}
      <Card className="overflow-hidden border-white/10 shadow-lg bg-card/60 backdrop-blur-md relative group mt-3">
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 p-2 rounded-full bg-background/20 hover:bg-background/40 transition-colors z-10"
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`h-5 w-5 transition-colors ${isFav ? 'fill-red-500 text-red-500' : 'text-foreground/70'}`} />
        </button>
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex flex-col">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                {currentLocation.name}
              </h2>
              <p className="text-muted-foreground text-lg mt-1">
                {currentLocation.admin1 ? `${currentLocation.admin1}, ` : ''}{currentLocation.country}
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Last updated: {format(new Date(current.time), 'h:mm a')}
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Icon className="h-24 w-24 text-primary opacity-80" strokeWidth={1.5} />
              </motion.div>
              <div className="flex flex-col items-end">
                <span className="text-5xl md:text-7xl font-bold tracking-tighter">
                  {Math.round(temp)}°
                </span>
                <span className="text-xl font-medium mt-2">{condition}</span>
                <span className="text-sm text-muted-foreground mt-1">
                  Feels like {Math.round(feelsLike)}°
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
