import { describeWeather, formatTemp } from '../utils/weatherCodes';
import type { City, CurrentWeather } from '../types';

interface Props {
  city: City;
  weather: CurrentWeather;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeatherCard({ city, weather, isFavorite, onToggleFavorite }: Props) {
  const { label, icon } = describeWeather(weather.weatherCode, weather.isDay);
  const time = new Date(weather.time).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <section className="current">
      <div className="current__top">
        <div>
          <h2 className="current__city">{city.name}</h2>
          <p className="current__meta">
            {city.country} · local time {time}
          </p>
        </div>
        <button
          className={`fav ${isFavorite ? 'fav--active' : ''}`}
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <div className="current__main">
        <span className="current__icon" aria-hidden>
          {icon}
        </span>
        <div>
          <p className="current__temp">{formatTemp(weather.temperature)}</p>
          <p className="current__label">{label}</p>
        </div>
      </div>

      <dl className="current__details">
        <div>
          <dt>Feels like</dt>
          <dd>{formatTemp(weather.apparentTemperature)}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.windSpeed)} km/h</dd>
        </div>
      </dl>
    </section>
  );
}
