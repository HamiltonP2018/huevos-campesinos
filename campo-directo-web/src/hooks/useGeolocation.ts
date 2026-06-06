import { useState, useEffect } from 'react';

interface GeolocationState {
  lat: number | null;
  lng: number | null;
  error: string | null;
  loading: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    lat: 2.4448,
    lng: -76.6147,
    error: null,
    loading: false,
  });

  const request = () => {
    if (!navigator.geolocation) {
      setState((s) => ({ ...s, error: 'Geolocalización no disponible' }));
      return;
    }
    setState((s) => ({ ...s, loading: true }));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        setState({
          lat: coords.latitude,
          lng: coords.longitude,
          error: null,
          loading: false,
        }),
      () =>
        setState({
          lat: 2.4448,
          lng: -76.6147,
          error: 'No se pudo obtener ubicación',
          loading: false,
        })
    );
  };

  useEffect(() => {
    // Default to Popayán — don't auto-request
  }, []);

  return { ...state, requestLocation: request };
}
