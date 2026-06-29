import { useState, useEffect } from 'react';
import SearchBar     from '../components/SearchBar';
import WeatherCard   from '../components/WeatherCard';
import PopularCities from '../components/PopularCities';
import useWeather    from '../hooks/useWeather';

const getBg = (code) => {
  if (!code) return 'from-blue-600 via-indigo-700 to-purple-900';
  if (code >= 200 && code < 300) return 'from-gray-800 via-slate-900 to-zinc-900';
  if (code >= 300 && code < 600) return 'from-slate-700 via-blue-800 to-slate-900';
  if (code >= 600 && code < 700) return 'from-blue-200 via-slate-300 to-blue-500';
  if (code >= 700 && code < 800) return 'from-gray-500 via-yellow-700 to-gray-700';
  if (code === 800)               return 'from-orange-400 via-yellow-400 to-blue-500';
  return 'from-slate-500 via-gray-600 to-slate-700';
};

export default function Home() {
  const {
    weather, loading, error,
    suggestions, search, getSuggestions, clearSuggestions,
  } = useWeather();

  const [unit, setUnit] = useState('C');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    search('Hyderabad');
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const bg = getBg(weather?.code);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bg} transition-all duration-1000`}>
      <div className="min-h-screen flex flex-col items-center px-4 py-10">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-white drop-shadow-lg mb-2">
            ⛅ WeatherNow
          </h1>
          <p className="text-white/55 text-sm">
            {time.toLocaleTimeString()} &nbsp;·&nbsp;
            {time.toLocaleDateString(undefined, {
              weekday: 'long', month: 'long', day: 'numeric',
            })}
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-xl mb-5">
          <SearchBar
            onSearch={search}
            suggestions={suggestions}
            onInput={getSuggestions}
            onClear={clearSuggestions}
            unit={unit}
            onToggleUnit={() => setUnit(u => u === 'C' ? 'F' : 'C')}
          />
        </div>

        {/* Popular Cities */}
        <div className="w-full max-w-xl mb-8">
          <PopularCities
            onSelect={(city) => { search(city); clearSuggestions(); }}
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-white text-center py-10">
            <div className="text-6xl animate-spin inline-block mb-4">🌀</div>
            <p className="opacity-70 text-lg font-medium">Fetching weather...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-500/20 border border-red-400/30 rounded-3xl
                          px-8 py-6 text-center max-w-sm">
            <div className="text-4xl mb-3">🚫</div>
            <p className="text-white font-medium">{error}</p>
            <p className="text-white/50 text-sm mt-2">
              Try: London, Tokyo, Dubai, Mumbai, Delhi…
            </p>
          </div>
        )}

        {/* Weather Card */}
        {weather && !loading && (
          <WeatherCard weather={weather} unit={unit} />
        )}

        <p className="text-white/20 text-xs mt-8">
          Search any city worldwide 🌍
        </p>
      </div>
    </div>
  );
}