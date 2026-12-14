export interface City {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  min: number;
  max: number;
  weatherCode: number;
  precipitationProbability: number;
}

export interface Forecast {
  current: CurrentWeather;
  daily: DailyForecast[];
}
