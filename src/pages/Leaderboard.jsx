import React, { useMemo } from "react";
import { useApp } from "../context/AppContext";

const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function Leaderboard() {
  const { quizResults } = useApp();

  const grouped = useMemo(() => {
    const map = Object.create(null);
    for (const r of quizResults) {
      const region = r.region || "Unknown";
      (map[region] ||= []).push(r);
    }
    for (const region of Object.keys(map)) {
      map[region].sort((a, b) => b.score - a.score || new Date(b.date) - new Date(a.date));
    }
    return map;
  }, [quizResults]);

  const hasAny = quizResults && quizResults.length > 0;

  return (
    <section className="max-w-6xl mx-auto px-4 pt-10">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">Leaderboard</h2>
        <p className="text-slate-300">Top scores by region</p>
      </div>

      {!hasAny && (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-slate-300">
          No quiz results yet. Take a quiz to appear on the board!
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REGIONS.map((region) => {
          const list = grouped[region] || [];
          return (
            <div
              key={region}
              className="rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-md"
            >
              <h3 className="font-semibold mb-3">{region}</h3>

              {list.length === 0 ? (
                <div className="text-slate-400 text-sm">No scores yet.</div>
              ) : (
                <ol className="space-y-2">
                  {list.slice(0, 10).map((r, i) => (
                    <li
                      key={`${r.username}-${r.date}-${i}`}
                      className="flex items-center justify-between rounded-xl bg-slate-950/50 border border-white/5 px-3 py-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm w-6 text-slate-400">{i + 1}.</span>
                        <div className="font-medium">{r.username}</div>
                      </div>
                      <div className="text-sm text-slate-300">
                        {r.score}/{r.total}
                        <span className="ml-2 text-slate-500">
                          {new Date(r.date).toLocaleDateString()}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}