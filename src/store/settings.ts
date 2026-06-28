import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';
type TempUnit = 'celsius' | 'fahrenheit';
type WindUnit = 'kmh' | 'mph';

interface SettingsState {
  theme: Theme;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  setTheme: (theme: Theme) => void;
  setTempUnit: (unit: TempUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      tempUnit: 'celsius',
      windUnit: 'kmh',
      setTheme: (theme) => set({ theme }),
      setTempUnit: (tempUnit) => set({ tempUnit }),
      setWindUnit: (windUnit) => set({ windUnit }),
    }),
    {
      name: 'weather-settings-storage',
    }
  )
);
