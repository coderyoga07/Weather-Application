import { useState, useEffect } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { searchCities } from '@/lib/api';
import type { LocationData, GeocodingResult } from '@/types/weather';
import { useLocationStore } from '@/store/location';
import { useWeatherStore } from '@/store/weather';

export function SearchBox() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const { setCurrentLocation, addRecentSearch } = useLocationStore();
  const { fetchWeather } = useWeatherStore();

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (query.length > 2) {
        setIsLoading(true);
        try {
          const data = await searchCities(query);
          setResults(data.results || []);
          setIsOpen(true);
        } catch (error) {
          console.error(error);
          setResults([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSelect = (result: GeocodingResult) => {
    const location: LocationData = {
      name: result.name,
      country: result.country,
      admin1: result.admin1,
      latitude: result.latitude,
      longitude: result.longitude,
    };
    setCurrentLocation(location);
    addRecentSearch(location);
    fetchWeather(location.latitude, location.longitude);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto z-40">
      <div className="relative flex items-center">
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-12 text-lg bg-background/60 backdrop-blur-sm border-white/20 shadow-sm"
          aria-label="Search for a city"
        />
        {isLoading && (
          <Loader2 className="absolute right-3 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-1 w-full rounded-md border bg-popover shadow-md">
          <ul className="max-h-60 overflow-auto py-1">
            {results.map((result) => (
              <li
                key={result.id}
                onClick={() => handleSelect(result)}
                className="flex cursor-pointer items-center gap-2 px-4 py-2 text-sm hover:bg-muted hover:text-accent-foreground"
              >
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="font-medium">{result.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {result.admin1 ? `${result.admin1}, ` : ''}{result.country}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
