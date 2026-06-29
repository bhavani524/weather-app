export default function StatCard({ icon, label, value }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl
                    bg-white/10 border border-white/15 backdrop-blur-md
                    hover:bg-white/20 hover:-translate-y-1 transition-all duration-200">
      <span className="text-2xl mb-1">{icon}</span>
      <span className="text-white font-bold text-lg">{value}</span>
      <span className="text-white/60 text-xs mt-0.5 uppercase tracking-wide">{label}</span>
    </div>
  );
}