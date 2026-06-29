import StatCard from './StatCard';

const getIcon = (code) => {
  if (!code) return '🌤️';
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 400) return '🌦️';
  if (code >= 500 && code < 600) return '🌧️';
  if (code >= 600 && code < 700) return '❄️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800)               return '☀️';
  if (code <= 802)                return '⛅';
  return '☁️';
};

export default function WeatherCard({ weather, unit }) {
  const toF  = c => Math.round(c * 9 / 5 + 32);
  const disp = c => unit === 'C' ? `${Math.round(c)}°C` : `${toF(c)}°F`;

  return (
    <div className="w-full max-w-md mx-auto rounded-3xl overflow-hidden
                    bg-white/15 backdrop-blur-2xl border border-white/25 shadow-2xl">
      {/* Main Info */}
      <div className="px-8 pt-8 pb-6 text-center text-white">
        <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-2">
          {new Date().toLocaleDateString(undefined, { weekday:'long', month:'long', day:'numeric' })}
        </p>
        <h2 className="text-3xl font-black">
          {weather.city}
          <span className="text-base font-normal text-white/50 ml-2">{weather.country}</span>
        </h2>
        <div className="text-8xl my-5 select-none">{getIcon(weather.code)}</div>
        <div className="text-7xl font-black tracking-tight mb-2">{disp(weather.temp)}</div>
        <p className="text-xl font-semibold opacity-90 capitalize">{weather.condition}</p>
        <p className="text-sm opacity-55 capitalize mt-1">{weather.desc}</p>
        <p className="text-xs opacity-40 mt-2">Feels like {disp(weather.feels)}</p>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-white/15" />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 p-6">
        <StatCard icon="💧" label="Humidity"   value={`${weather.humidity}%`} />
        <StatCard icon="💨" label="Wind"       value={`${weather.wind} km/h`} />
        <StatCard icon="🌡️" label="Pressure"   value={`${weather.pressure} hPa`} />
        <StatCard icon="👁️" label="Visibility" value={`${weather.vis} km`} />
      </div>

      <div className="text-center pb-5 text-white/20 text-xs">
        Demo Data · 50+ cities worldwide
      </div>
    </div>
  );
}