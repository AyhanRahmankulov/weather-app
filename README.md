# 🌤️ Weather App

Weather forecast app built with **React + TypeScript** and the free [Open-Meteo](https://open-meteo.com) API (no API key needed).

**🔗 Live demo:** https://ayhanrahmankulov.github.io/weather-app/

## Features

- City search with autocomplete: **debounced** requests, keyboard navigation (↑ ↓ Enter Esc)
- Current weather: temperature, feels like, humidity, wind
- 7-day forecast with a temperature range bar and chance of rain
- Loading skeletons, error state with a *Try again* button
- Outdated requests are cancelled with `AbortController` (no race conditions)
- Favorite cities saved in `localStorage`
- Responsive layout

## Tech stack

React 18 · TypeScript · Vite · Fetch API · REST · CSS · GitHub Actions + GitHub Pages

## Project structure

```
src/
├── api/          # weather.ts — requests to Open-Meteo and mapping to app types
├── components/   # SearchBar, CurrentWeatherCard, ForecastList
├── hooks/        # useDebounce, useForecast (loading / success / error state)
├── utils/        # weather codes → labels and icons
├── types.ts
└── App.tsx
```

## Run locally

```bash
npm install
npm run dev
```

---

🇷🇺 Приложение погоды на React и TypeScript: поиск города с автодополнением, текущая погода и прогноз на 7 дней, обработка загрузки и ошибок, избранные города.
