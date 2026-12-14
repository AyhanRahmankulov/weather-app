import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastList } from './components/ForecastList';
import { useForecast } from './hooks/useForecast';
import type { City } from './types';

const DEFAULT_CITY: City = {
  id: 625144,
  name: 'Minsk',
  country: 'Belarus',
  latitude: 53.9,
  longitude: 27.56667,
};

const FAVORITES_KEY = 'weather-app:favorites';

function loadFavorites(): City[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]') as City[];
  } catch {
    return [];
  }
}

export default function App() {
  const [city, setCity] = useState<City>(() => loadFavorites()[0] ?? DEFAULT_CITY);
  const [favorites, setFavorites] = useState<City[]>(loadFavorites);
  const { state, retry } = useForecast(city);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = favorites.some((f) => f.id === city.id);
  const toggleFavorite = () =>
    setFavorites((prev) =>
      isFavorite ? prev.filter((f) => f.id !== city.id) : [...prev, city],
    );

  return (
    <div className="app">
      <header className="app__header">
        <h1>Weather</h1>
        <SearchBar onSelect={setCity} />
      </header>

      {favorites.length > 0 && (
        <nav className="favorites" aria-label="Favorite cities">
          {favorites.map((f) => (
            <button
              key={f.id}
              className={`chip ${f.id === city.id ? 'chip--active' : ''}`}
              onClick={() => setCity(f)}
            >
              {f.name}
            </button>
          ))}
        </nav>
      )}

      {state.status === 'loading' && (
        <div className="skeleton" aria-busy="true">
          <div className="skeleton__block skeleton__block--big" />
          <div className="skeleton__block" />
        </div>
      )}

      {state.status === 'error' && (
        <div className="error" role="alert">
          <p>Could not load the weather: {state.message}</p>
          <button className="btn" onClick={retry}>
            Try again
          </button>
        </div>
      )}

      {state.status === 'success' && (
        <main className="content">
          <CurrentWeatherCard
            city={city}
            weather={state.data.current}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
          <ForecastList days={state.data.daily} />
        </main>
      )}

      <footer className="app__footer">
        Data: <a href="https://open-meteo.com" target="_blank" rel="noreferrer">Open-Meteo</a>
      </footer>
    </div>
  );
}
