# SkyPulse — Premium Weather Dashboard

SkyPulse is a gorgeous, responsive, and robust weather dashboard built with React 19, Vite, and Tailwind CSS. It leverages the free Open-Meteo API to provide real-time weather data, 7-day forecasts, and hourly trends, all wrapped in a premium UI with fluid animations.

## Features

- **Real-Time Weather:** Get instant access to current temperature, "feels like", conditions, wind speed, UV index, and more.
- **Hourly & 7-Day Forecasts:** Interactive charts (via Recharts) mapping out the 24-hour temperature trend and a complete 7-day outlook.
- **Dynamic Animated UI:** 
  - Uses `framer-motion` for staggered load animations and smooth transitions.
  - The background gradient dynamically changes based on the time of day and the current weather condition (e.g., clear, rain, snow).
  - Includes a lightweight, hardware-accelerated particle system for rain and snow overlays.
- **Saved Locations (Favorites):** Save your favorite cities with a single click. The data persists across reloads via `localStorage`.
- **Customizable Themes & Units:** Instantly toggle between Dark/Light modes and Celsius/Fahrenheit units.
- **100% Free API:** Uses the powerful Open-Meteo API, requiring absolutely no API keys or backend setup.

## Technology Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui + Lucide React (Icons)
- **State Management:** Zustand (with persist middleware)
- **Animations:** Framer Motion
- **Data Visualization:** Recharts
- **Notifications:** Sonner
- **API:** Open-Meteo (Geocoding & Forecast APIs)

## Running Locally

To run this project on your local machine, simply clone the repository and install the dependencies:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Environment Variables

This project does **not** require any API keys to function because Open-Meteo is a completely free and open-source API. However, an `.env.example` file is included should you wish to add analytics or other protected services in the future.

## Building for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be output to the `dist` directory.

## Deployment

The project includes a `vercel.json` file to ensure client-side routing is handled correctly on Vercel. 
To deploy, you can simply import the repository into your Vercel or Netlify dashboard, and the build settings will be automatically detected.
