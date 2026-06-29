const CITIES = [
  'London','New York','Tokyo','Dubai','Sydney',
  'Mumbai','Paris','Singapore','Cairo','Toronto',
  'Delhi','Berlin','Hyderabad','Bangkok','Seoul',
];

export default function PopularCities({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {CITIES.map(c => (
        <button key={c} onClick={() => onSelect(c)}
          className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/25
                     border border-white/20 text-white/80 hover:text-white
                     text-xs font-medium transition-all hover:scale-105 active:scale-95">
          {c}
        </button>
      ))}
    </div>
  );
}