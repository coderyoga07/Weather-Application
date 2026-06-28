import { create } from 'zustand';
import type { WeatherResponse } from '../types/weather';
import { fetchWeatherData } from '../lib/api';
import { toast } from 'sonner';

interface WeatherState {
  weatherData: WeatherResponse | null;
  isLoading: boolean;
  error: string | null;
  fetchWeather: (lat: number, lon: number) => Promise<void>;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  weatherData: null,
  isLoading: false,
  error: null,
  fetchWeather: async (lat: number, lon: number) => {
    try {
      set({ isLoading: true, error: null });
      const data = await fetchWeatherData(lat, lon);
      set({ weatherData: data, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch weather data. Please try again.', isLoading: false });
      toast.error('Failed to fetch weather data');
    }
  },
}));
