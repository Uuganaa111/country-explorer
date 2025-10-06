import React, { useState } from "react";
import CountryCard from "../components/CountryCard";

const REGIONS = ["Europe", "Asia", "Oceania", "Americas", "Africa"];
const FIELDS = "name,flags,population,capital,currencies,maps";

export default function CountriesPage() {
  const [region, setRegion] = useState("Europe");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFetch() {
    setLoading(true); setError("");
    try {
      const res = await fetch(`https://restcountries.com/v3.1/region/${region.toLowerCase()}?fields=${FIELDS}`);
      if (!res.ok) throw new Error("Fetch failed");
      const data = await res.json();
      data.sort((a,b)=>a.name.common.localeCompare(b.name.common));
      setCountries(data);
    } catch (e) {
      setError("Could not fetch countries.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 pt-10">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h2 className="text-2xl font-bold mr-auto">Countries</h2>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-xl bg-slate-900 border border-white/10 px-3 py-2"
        >
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
        <button
          onClick={handleFetch}
          className="rounded-xl px-4 py-2 bg-indigo-600 hover:bg-indigo-500 font-medium shadow"
        >
          Fetch
        </button>
      </div>

      {loading && <div className="text-slate-300">Loading…</div>}
      {error && <div className="text-rose-400">{error}</div>}

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))]">
        {countries.map(c => (
          <CountryCard key={c.name.common} country={c} />
        ))}
      </div>
    </section>
  );
}