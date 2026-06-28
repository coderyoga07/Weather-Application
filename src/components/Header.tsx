import { Moon, Sun, WifiOff } from 'lucide-react';
import { useSettingsStore } from '../store/settings';
import { Button } from './ui/button';
import { useOffline } from '../hooks/useOffline';

export function Header() {
  const { theme, setTheme, tempUnit, setTempUnit } = useSettingsStore();
  const isOffline = useOffline();

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const toggleUnit = () => {
    setTempUnit(tempUnit === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sun className="h-6 w-6 text-yellow-500" />
          <span className="text-xl font-bold flex items-center gap-2">
            WeatherDash
            {isOffline && (
              <span className="flex items-center gap-1 text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full ml-2">
                <WifiOff className="h-3 w-3" />
                Offline
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleUnit}
            className="w-9 h-9 font-medium"
            aria-label={`Switch to ${tempUnit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
            title={`Switch to ${tempUnit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
          >
            °{tempUnit === 'celsius' ? 'C' : 'F'}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-9 h-9"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === 'light' ? (
              <Sun className="h-5 w-5" />
            ) : theme === 'dark' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <span className="text-xs font-semibold">SYS</span>
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
