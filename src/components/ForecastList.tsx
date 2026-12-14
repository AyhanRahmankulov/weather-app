import { describeWeather, formatTemp } from '../utils/weatherCodes';
import type { DailyForecast } from '../types';

interface Props {
  days: DailyForecast[];
}

export function ForecastList({ days }: Props) {
  // used to draw each day's temperature range on a shared scale
  const weekMin = Math.min(...days.map((d) => d.min));
  const weekMax = Math.max(...days.map((d) => d.max));
  const span = weekMax - weekMin || 1;

  return (
    <section className="forecast">
      <h3 className="forecast__title">7-day forecast</h3>
      <ul className="forecast__list">
        {days.map((day, i) => {
          const { icon, label } = describeWeather(day.weatherCode);
          const dayName =
            i === 0
              ? 'Today'
              : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
          const left = ((day.min - weekMin) / span) * 100;
          const width = ((day.max - day.min) / span) * 100;

          return (
            <li key={day.date} className="forecast__day">
              <span className="forecast__name">{dayName}</span>
              <span className="forecast__icon" title={label}>
                {icon}
              </span>
              <span className="forecast__rain">💧 {day.precipitationProbability}%</span>
              <span className="forecast__min">{formatTemp(day.min)}</span>
              <span className="forecast__range">
                <span className="forecast__bar" style={{ left: `${left}%`, width: `${width}%` }} />
              </span>
              <span className="forecast__max">{formatTemp(day.max)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
