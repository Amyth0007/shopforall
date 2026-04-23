import { useState, useEffect } from 'react';

// Default location (e.g., Delhi) if permission denied
const DEFAULT_LOCATION = { lat: 28.6139, lng: 77.2090 };

export const useGeolocation = () => {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        // Fallback to default which is already set in state
        setLoading(false);
      }
    );
  }, []);

  return { location, error, loading };
};
