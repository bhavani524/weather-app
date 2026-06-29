import { useState, useCallback } from 'react';
import cities from '../data/cities';

export default function useWeather() {
  const [weather,     setWeather]     = useState(null);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const search = useCallback((cityName) => {
    if (!cityName?.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);
    setSuggestions([]);
    setTimeout(() => {
      const data = cities[cityName.trim().toLowerCase()];
      if (data) setWeather(data);
      else setError(`"${cityName}" not found. Try another city.`);
      setLoading(false);
    }, 600);
  }, []);

  const getSuggestions = useCallback((val) => {
    if (val.length < 2) { setSuggestions([]); return; }
    setSuggestions(
      Object.values(cities)
        .filter(c => c.city.toLowerCase().startsWith(val.toLowerCase()))
        .slice(0, 7)
    );
  }, []);

  const clearSuggestions = () => setSuggestions([]);

  return { weather, loading, error, suggestions, search, getSuggestions, clearSuggestions };
}