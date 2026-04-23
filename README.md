# AirAware - Real-Time Pollution & Health Advisory Platform

AirAware is a React, Redux Toolkit, and Tailwind CSS web app for monitoring city air quality, pollutant concentration, weather context, and health recommendations.

## Features

- City-based AQI dashboard with PM2.5, PM10, CO, NO2, SO2, O3, temperature, and humidity.
- OpenWeather Air Pollution API and Weather API integration.
- Demo fallback data when API keys are not present.
- AQI trend line chart and pollutant comparison bar chart with Recharts.
- Health advisory for children, elderly people, and the general public.
- Custom Health Risk Score combining AQI, pollutants, and humidity.
- Safe Time to Go Outside recommendation.
- Search, AQI-level filter, and pollution-level sorting.
- Dark mode persisted in local storage.
- Favorite cities persisted locally.
- Lazy-loaded routes, debounced search, memoized city filtering, error boundaries, and responsive UI.
- Auto-refreshes the dashboard every 5 minutes.

## Tech Stack

- React + Vite
- JavaScript ES6+
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- Recharts
- Vercel or Netlify deployment

## Folder Structure

```text
src/
  components/
  hooks/
  pages/
  services/
  store/
    slices/
  styles/
  utils/
```

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Environment Variables

Create `.env` from `.env.example`:

```bash
VITE_OPENWEATHER_API_KEY=your_openweather_api_key
```

Add `VITE_OPENWEATHER_API_KEY` for live AQI and weather data. Without it, the app runs with built-in demo fallback data so the UI remains usable.

## Build

```bash
npm run build
npm run preview
```

## Deployment

### Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Set environment variables from `.env.example`.
4. Use the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`

### Netlify

1. Push this project to GitHub.
2. Create a new Netlify site from Git.
3. Set environment variables from `.env.example`.
4. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`

## Screenshots

Run the app locally and capture:

- Home page with featured cities.
- Dashboard page with AQI, pollutants, charts, and health advisory.
- Favorites page.

## Notes

OpenWeather's Air Pollution API returns a 1-5 AQI index, so AirAware also computes a more visible AQI-style value from PM2.5 and PM10 concentration to power the Good, Moderate, and Poor visual bands.
