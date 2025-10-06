import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

async function fetchCountryByName(name) {
  const FIELDS = "name,flags,population,capital,currencies,maps";
  let res = await fetch(
    `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true&fields=${FIELDS}`
  );
  if (res.ok) {
    const arr = await res.json();
    if (arr?.[0]) return arr[0];
  }
  res = await fetch(
    `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=${FIELDS}`
  );
  if (!res.ok) throw new Error("Country not found");
  const arr = await res.json();
  return arr?.[0];
}

export default function CountryDetail() {
  const { name } = useParams(); // matches /countries/:name
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const { saveCountry, removeCountry, isSaved } = useApp();

  useEffect(() => {
    (async () => {
      setLoading(true); setErr("");
      try {
        const c = await fetchCountryByName(name);
        setCountry(c);
      } catch (e) {
        setErr("Could not load country.");
      } finally {
        setLoading(false);
      }
    })();
  }, [name]);

  if (loading) return <section className="pt-10">Loading…</section>;
  if (err || !country) return <section className="pt-10 text-rose-400">{err || "Not found"}</section>;

  const common = country.name?.common ?? "—";
  const flag = country.flags?.png || country.flags?.svg;
  const capital = country.capital?.[0] ?? "—";
  const population = (country.population ?? 0).toLocaleString();
  const currencies = country.currencies
    ? Object.entries(country.currencies).map(([code, obj]) => `${obj.name} (${code})`).join(", ")
    : "—";
  const mapsUrl = country.maps?.googleMaps || "#";

  const saved = isSaved(common);

  return (
    <section className="max-w-6xl mx-auto px-4 pt-10">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Flag card */}
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-lg">
          <img src={flag} alt={common} className="w-full h-80 object-cover" />
        </div>

        {/* Info card */}
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">{common}</h2>
          <ul className="space-y-2 text-slate-200">
            <li><span className="text-slate-400">Capital:</span> {capital}</li>
            <li><span className="text-slate-400">Population:</span> {population}</li>
            <li><span className="text-slate-400">Currency:</span> {currencies}</li>
            <li>
              <a className="text-indigo-400 hover:underline" href={mapsUrl} target="_blank" rel="noreferrer">
                Open in Google Maps →
              </a>
            </li>
          </ul>

          <div className="mt-6 flex gap-3">
            {saved ? (
              <button
                onClick={() => removeCountry(common)}
                className="rounded-xl px-4 py-2 bg-rose-600 hover:bg-rose-500 font-medium"
              >
                Remove from collection
              </button>
            ) : (
              <button
                onClick={() =>
                  saveCountry({ name: common, flag, capital, population: country.population, mapsUrl })
                }
                className="rounded-xl px-4 py-2 bg-emerald-600 hover:bg-emerald-500 font-medium"
              >
                Save to collection
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}