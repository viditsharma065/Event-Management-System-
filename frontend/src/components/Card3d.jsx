export default function Card3D({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-slate-900/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-200 hover:border-sky-400/40 hover:bg-slate-900/85 ${className}`}
    >
      {children}
    </div>
  );
}
