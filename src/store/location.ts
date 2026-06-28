import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LocationData } from '../types/weather';

interface LocationState {
  currentLocation: LocationData | null;
  favorites: LocationData[];
  recentSearches: LocationData[];
  setCurrentLocation: (location: LocationData) => void;
  addFavorite: (location: LocationData) => void;
  removeFavorite: (latitude: number, longitude: number) => void;
  addRecentSearch: (location: LocationData) => void;
  isFavorite: (latitude: number, longitude: number) => boolean;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set, get) => ({
      currentLocation: null,
      favorites: [],
      recentSearches: [],
      setCurrentLocation: (location) => set({ currentLocation: location }),
      addFavorite: (location) =>
        set((state) => {
          if (state.favorites.some((f) => f.latitude === location.latitude && f.longitude === location.longitude)) {
            return state;
          }
          return { favorites: [...state.favorites, location] };
        }),
      removeFavorite: (latitude, longitude) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.latitude !== latitude || f.longitude !== longitude),
        })),
      addRecentSearch: (location) =>
        set((state) => {
          const filtered = state.recentSearches.filter(
            (s) => s.latitude !== location.latitude || s.longitude !== location.longitude
          );
          return {
            recentSearches: [location, ...filtered].slice(0, 5), // Keep only last 5
          };
        }),
      isFavorite: (latitude, longitude) => {
        return get().favorites.some((f) => f.latitude === latitude && f.longitude === longitude);
      },
    }),
    {
      name: 'weather-location-storage',
    }
  )
);
