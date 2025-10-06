import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
  const name = country?.name?.common || "Unknown";
  const flag = country?.flags?.png || country?.flags?.svg;

  return (
    <Link
      to={`/countries/${encodeURIComponent(name)}`}
      title={name}
      className="group block rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-white/20 hover:shadow-lg hover:-translate-y-1 transition-transform"
    >
      {/* Flag */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={flag}
          alt={name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Country name */}
      <div className="px-3 py-2 font-semibold text-center text-slate-100 group-hover:text-indigo-300 transition-colors">
        {name}
      </div>
    </Link>
  );
}