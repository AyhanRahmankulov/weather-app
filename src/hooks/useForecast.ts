import { useEffect, useState } from 'react';
import { getForecast } from '../api/weather';
import type { City, Forecast } from '../types';

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: Forecast }
  | { status: 'error'; message: string };

export function useForecast(city: City | null) {
  const [state, setState] = useState<State>({ status: 'idle' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!city) return;
    const controller = new AbortController();
    setState({ status: 'loading' });

    getForecast(city, controller.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return; // a newer request replaced this one
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Something went wrong',
        });
      });

    return () => controller.abort();
  }, [city, reloadKey]);

  return { state, retry: () => setReloadKey((k) => k + 1) };
}
