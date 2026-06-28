import { useWeatherStore } from '@/store/weather';
import { useSettingsStore } from '@/store/settings';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Droplets, Wind, Sun, Gauge, Sunrise, Sunset } from 'lucide-react';
import { convertWindSpeed } from '@/lib/weather-utils';
import { format } from 'date-fns';

function MetricCard({ title, value, icon: Icon, description }: any) {
  return (
    <div className="h-full transition-transform duration-200 hover:scale-[1.03] hover:shadow-md rounded-lg">
      <Card className="h-full bg-card/80 backdrop-blur-sm border-white/10 shadow-sm">
        <CardContent className="p-4 flex flex-col justify-between h-full">
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <Icon className="h-4 w-4" />
            <span className="text-sm font-medium">{title}</span>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">{value}</p>
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function MetricGrid() {
  const { weatherData, isLoading } = useWeatherStore();
  const { windUnit } = useSettingsStore();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!weatherData) return null;

  const { current, daily } = weatherData;
  const windSpeed = convertWindSpeed(current.wind_speed_10m, windUnit);
  const windLabel = windUnit === 'kmh' ? 'km/h' : 'mph';

  const sunrise = daily.sunrise[0] ? format(new Date(daily.sunrise[0]), 'h:mm a') : '--';
  const sunset = daily.sunset[0] ? format(new Date(daily.sunset[0]), 'h:mm a') : '--';
  const uvIndex = daily.uv_index_max[0] ?? '--';

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      <MetricCard 
        title="Humidity" 
        value={`${current.relative_humidity_2m}%`} 
        icon={Droplets} 
      />
      <MetricCard 
        title="Wind" 
        value={`${Math.round(windSpeed)} ${windLabel}`} 
        icon={Wind} 
        description={`Direction: ${current.wind_direction_10m}°`}
      />
      <MetricCard 
        title="UV Index" 
        value={uvIndex} 
        icon={Sun} 
        description="Max for today"
      />
      <MetricCard 
        title="Pressure" 
        value={`${current.pressure_msl} hPa`} 
        icon={Gauge} 
      />
      <MetricCard 
        title="Sunrise" 
        value={sunrise} 
        icon={Sunrise} 
      />
      <MetricCard 
        title="Sunset" 
        value={sunset} 
        icon={Sunset} 
      />
    </div>
  );
}
