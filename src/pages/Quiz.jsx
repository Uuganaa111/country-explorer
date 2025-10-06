import React, { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

const REGIONS = ["Europe", "Asia", "Oceania", "Americas", "Africa"];
const FIELDS = "name,flags";

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalize(s = "") {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
}

export default function Quiz() {
  const { addQuizResult } = useApp();
  const [phase, setPhase] = useState("setup"); 
  const [username, setUsername] = useState("");
  const [region, setRegion] = useState("Europe");

  const [countries, setCountries] = useState([]); 
  const [questions, setQuestions] = useState([]); 
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(""); 
  const [loading, setLoading] = useState(false);

  async function startQuiz() {
    if (!username.trim()) {
      alert("Please enter a username");
      return;
    }
    setLoading(true);
    setFeedback("");
    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/region/${region.toLowerCase()}?fields=${FIELDS}`
      );
      if (!res.ok) throw new Error("Failed to fetch countries");
      const data = await res.json();
      const sorted = data.sort((a,b)=>a.name.common.localeCompare(b.name.common));
      setCountries(sorted);

      const picked = shuffle(sorted).slice(0, 15);
      setQuestions(picked);
      setIdx(0);
      setScore(0);
      setAnswer("");
      setPhase("running");
    } catch (e) {
      alert("Could not load countries for quiz.");
    } finally {
      setLoading(false);
    }
  }

  function submit() {
    const current = questions[idx];
    if (!current) return;

    const correct = normalize(current.name.common);
    const user = normalize(answer);

    let newScore = score;
    if (user === correct) {
      newScore = score + 1;
      setScore(newScore);
      setFeedback("✅ Correct!");
    } else {
      setFeedback(`❌ Wrong — ${current.name.common}`);
    }

    // brief pause then next question / finish
    setTimeout(() => {
      setFeedback("");
      setAnswer("");
      if (idx + 1 < questions.length) {
        setIdx(i => i + 1);
      } else {
        setPhase("finished");
        addQuizResult({
          username: username.trim(),
          region,
          score: newScore,
          total: questions.length,
          date: new Date().toISOString(),
        });
      }
    }, 900);
  }

  if (phase === "setup") {
    return (
      <section className="max-w-xl mx-auto px-4 pt-10">
        <h2 className="text-2xl font-bold mb-4">Quiz</h2>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1">Username</label>
            <input
              className="w-full rounded-xl bg-slate-950 border border-white/10 px-3 py-2"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Region</label>
            <select
              className="w-full rounded-xl bg-slate-950 border border-white/10 px-3 py-2"
              value={region}
              onChange={e => setRegion(e.target.value)}
            >
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>

          <button
            onClick={startQuiz}
            disabled={loading}
            className="w-full rounded-xl px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 font-medium"
          >
            {loading ? "Loading…" : "Start Quiz"}
          </button>
        </div>
      </section>
    );
  }

  if (phase === "running") {
    const q = questions[idx];
    return (
      <section className="max-w-2xl mx-auto px-4 pt-10">
        <div className="mb-3 text-slate-300">
          {username} — {region} — Question {idx + 1} / {questions.length} — Score: {score}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-lg">
          <div className="aspect-[5/3] overflow-hidden rounded-t-2xl bg-slate-950 flex items-center justify-center">
            <img
            src={q.flags.png || q.flags.svg}
            alt={q.name.common}
            className="max-w-full max-h-full object-contain"
          />
        </div>

          <div className="p-4">
            <label className="block text-sm text-slate-300 mb-1">
              Which country does this flag belong to?
            </label>
            <div className="flex gap-2">
              <input
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                onKeyDown={e => e.key === "Enter" && submit()}
                placeholder="Type country name"
                className="flex-1 rounded-xl bg-slate-950 border border-white/10 px-3 py-2"
              />
              <button
                onClick={submit}
                className="rounded-xl px-4 py-2 bg-emerald-600 hover:bg-emerald-500 font-medium"
              >
                Submit
              </button>
            </div>

            {!!feedback && (
              <div className="mt-3 text-sm">
                {feedback}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // finished
  return (
    <section className="max-w-xl mx-auto px-4 pt-10">
      <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center space-y-3">
        <h2 className="text-2xl font-bold">Finished!</h2>
        <p className="text-slate-300">
          {username} — {region}
        </p>
        <p className="text-3xl font-extrabold">{score} / {questions.length}</p>

        <div className="flex gap-2 justify-center">
          <button
            onClick={() => setPhase("setup")}
            className="rounded-xl px-4 py-2 bg-slate-800 hover:bg-slate-700"
          >
            New Quiz
          </button>
        </div>
      </div>
    </section>
  );
}