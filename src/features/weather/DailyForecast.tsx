import { useWeatherStore } from '@/store/weather';
import { useSettingsStore } from '@/store/settings';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { getWeatherIcon, convertTemperature } from '@/lib/weather-utils';
import { format, isToday } from 'date-fns';

export function DailyForecast() {
  const { weatherData } = useWeatherStore();
  const { tempUnit } = useSettingsStore();

  if (!weatherData) return null;

  const { daily } = weatherData;

  return (
    <div className="h-full transition-transform duration-300 hover:scale-[1.02]">
      <Card className="h-full bg-card/60 backdrop-blur-md border-white/10 shadow-lg flex flex-col">
        <CardHeader>
          <CardTitle className="text-xl">7-Day Forecast</CardTitle>
        </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {daily.time.map((timeStr, index) => {
            const date = new Date(timeStr);
            const isTodayDate = isToday(date);
            const minTemp = Math.round(convertTemperature(daily.temperature_2m_min[index], tempUnit));
            const maxTemp = Math.round(convertTemperature(daily.temperature_2m_max[index], tempUnit));
            
            // Assume daytime for daily forecast icons
            const Icon = getWeatherIcon(daily.weather_code[index], 1);

            return (
              <div key={timeStr} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="w-24">
                  <span className={`font-medium ${isTodayDate ? 'text-primary' : ''}`}>
                    {isTodayDate ? 'Today' : format(date, 'EEEE')}
                  </span>
                </div>
                
                <div className="flex items-center justify-center flex-1">
                  <Icon className="h-6 w-6 text-muted-foreground" />
                </div>
                
                <div className="flex items-center justify-end w-32 gap-3 text-sm">
                  <span className="text-muted-foreground font-medium">{minTemp}°</span>
                  {/* Visual Temperature Range Bar */}
                  <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden flex">
                     {/* Simplified bar, just for aesthetic */}
                     <div className="h-full bg-gradient-to-r from-blue-400 to-orange-400 w-full opacity-70" />
                  </div>
                  <span className="font-bold">{maxTemp}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
    </div>
  );
}
