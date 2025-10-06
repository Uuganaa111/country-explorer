import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Collection() {
  const { savedCountries, removeCountry } = useApp();

  return (
    <section className="max-w-6xl mx-auto px-4 pt-10">
      <div className="mb-4 flex items-center">
        <h2 className="text-2xl font-bold">Collection</h2>
      </div>

      {!savedCountries.length && (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-slate-300">
          You haven’t saved any countries yet.
          <Link to="/countries" className="ml-2 text-indigo-400 hover:underline">
            Go study countries →
          </Link>
        </div>
      )}

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(180px,1fr))]">
        {savedCountries.map((c) => (
          <div
            key={c.name}
            className="group rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-white/20 hover:shadow-lg transition"
          >
            <Link to={`/countries/${encodeURIComponent(c.name)}`} title={c.name}>
              <div className="aspect-[5/3] overflow-hidden">
                <img
                  src={c.flag}
                  alt={c.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition"
                />
              </div>
            </Link>

            <div className="px-3 py-2 flex items-center justify-between">
              <Link
                to={`/countries/${encodeURIComponent(c.name)}`}
                className="font-semibold hover:underline"
              >
                {c.name}
              </Link>

              <button
                onClick={() => removeCountry(c.name)}
                className="text-sm rounded-lg px-2 py-1 bg-rose-600 hover:bg-rose-500"
                title="Remove from collection"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}