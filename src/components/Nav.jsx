import { NavLink } from "react-router-dom";

const base = "px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition";
const active = "bg-white/10";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-lg font-semibold tracking-wide">Country Explorer</div>
        <nav className="flex gap-1">
          <NavLink to="/" className={({isActive}) => `${base} ${isActive?active:""}`}>Home</NavLink>
          <NavLink to="/countries" className={({isActive}) => `${base} ${isActive?active:""}`}>Study countries</NavLink>
          <NavLink to="/collection" className={({isActive}) => `${base} ${isActive?active:""}`}>Collection</NavLink>
          <NavLink to="/quiz" className={({isActive}) => `${base} ${isActive?active:""}`}>Quiz</NavLink>
          <NavLink to="/leaderboard" className={({isActive}) => `${base} ${isActive?active:""}`}>Leaderboard</NavLink>
        </nav>
      </div>
    </header>
  );
}