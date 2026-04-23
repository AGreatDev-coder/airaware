import { Heart, Moon, Sun, Wind } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/slices/themeSlice';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-semibold transition duration-300 ${
    isActive
      ? 'bg-sea text-white shadow-soft'
      : 'text-slate-700 hover:bg-white/80 hover:text-sea dark:text-slate-200 dark:hover:bg-slate-800/80'
  }`;

export default function Navbar() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  return (
    <header className="glass-nav fixed inset-x-0 top-0 z-40 border-b border-white/70 bg-mist/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-2 text-lg font-black tracking-normal text-sea dark:text-emerald-300">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-sea text-white shadow-soft transition duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3">
            <Wind size={22} />
          </span>
          <span>AirAware</span>
        </NavLink>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard/Delhi" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass}>
            Favorites
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:text-sea dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            type="button"
            onClick={() => dispatch(toggleTheme())}
            title="Toggle dark mode"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <NavLink
            to="/favorites"
            className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:text-sea dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 md:hidden"
            aria-label="Favorites"
          >
            <Heart size={18} />
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
