import { useState } from 'react';

export default function SearchBar({ onSearch, suggestions, onInput, onClear, unit, onToggleUnit }) {
  const [query, setQuery] = useState('');

  const handleInput = (e) => {
    setQuery(e.target.value);
    onInput(e.target.value);
  };

  const handleSearch = (city) => {
    const q = city || query;
    if (!q.trim()) return;
    setQuery(q);
    onSearch(q);
    onClear();
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 text-lg">🔍</span>
          <input
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md
                       border border-white/20 text-white placeholder-white/40 outline-none
                       focus:ring-2 focus:ring-white/30 text-sm font-medium"
            placeholder="Search any city worldwide..."
            value={query}
            onChange={handleInput}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden
                            z-50 bg-slate-900/95 border border-white/10 shadow-2xl">
              {suggestions.map(s => (
                <div key={s.city}
                  className="flex items-center justify-between px-4 py-3 cursor-pointer
                             hover:bg-white/10 transition-colors text-sm"
                  onClick={() => { setQuery(s.city); handleSearch(s.city); }}>
                  <span className="text-white font-medium">{s.city}</span>
                  <span className="text-white/40 text-xs">{s.country}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <button onClick={() => handleSearch()}
          className="px-5 py-3.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/20
                     text-white font-bold transition-all hover:scale-105 active:scale-95">
          Search
        </button>
        <button onClick={onToggleUnit}
          className="px-4 py-3.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/20
                     text-white font-bold transition-all hover:scale-105 active:scale-95 text-sm">
          °{unit === 'C' ? 'F' : 'C'}
        </button>
      </div>
    </div>
  );
}