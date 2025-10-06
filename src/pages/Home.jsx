import { Link } from "react-router-dom";

const Btn = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center justify-center rounded-2xl px-5 py-3 bg-slate-800 hover:bg-slate-700 shadow-md transition"
  >
    {children}
  </Link>
);

export default function Home() {
  return (
    <section className="max-w-4xl mx-auto px-4 pt-16 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
        Country Quiz :)
      </h1>
      <p className="mt-3 text-slate-300">
        Goodluck
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Btn to="/countries">Study countries</Btn>
        <Btn to="/collection">Collection</Btn>
        <Btn to="/quiz">Quiz</Btn>
        <Btn to="/leaderboard">Leaderboard</Btn>
      </div>
    </section>
  );
}