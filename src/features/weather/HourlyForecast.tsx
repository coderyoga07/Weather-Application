import { useWeatherStore } from '@/store/weather';
import { useSettingsStore } from '@/store/settings';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { convertTemperature } from '@/lib/weather-utils';
import { format } from 'date-fns';

export function HourlyForecast() {
  const { weatherData } = useWeatherStore();
  const { tempUnit } = useSettingsStore();

  if (!weatherData) return null;

  const { hourly } = weatherData;
  const now = new Date();
  
  // Find the index of the current hour
  const currentIndex = hourly.time.findIndex((t) => new Date(t) >= now);
  
  // Get next 24 hours
  const startIdx = Math.max(0, currentIndex - 1);
  const endIdx = startIdx + 24;

  const chartData = hourly.time.slice(startIdx, endIdx).map((timeStr, index) => {
    const rawTemp = hourly.temperature_2m[startIdx + index];
    return {
      time: format(new Date(timeStr), 'ha'),
      temp: Math.round(convertTemperature(rawTemp, tempUnit)),
    };
  });

  return (
    <div className="h-full transition-transform duration-300 hover:scale-[1.01]">
      <Card className="h-full bg-card/60 backdrop-blur-md border-white/10 shadow-lg flex flex-col">
        <CardHeader>
          <CardTitle className="text-xl">Hourly Forecast</CardTitle>
        </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => `${value}°`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '8px'
                }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
                formatter={(value) => [`${value}°`, 'Temperature']}
              />
              <Area 
                type="monotone" 
                dataKey="temp" 
                stroke="hsl(var(--primary))" 
                fillOpacity={1} 
                fill="url(#colorTemp)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
    </div>
  );
}
