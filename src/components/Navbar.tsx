import { NavLink } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

const linkBase =
  "px-3 py-2 rounded-lg text-sm font-semibold transition-colors";
const linkInactive = "text-white/80 hover:text-white hover:bg-white/10";
const linkActive = "bg-white text-pokered shadow";

export default function Navbar() {
  const favCount = useAppSelector((s) => s.favorites.favourites.length);
  const collectionCount = useAppSelector((s) => s.collections.collections.length);

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-pokered via-pokered2 to-pokered shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full pokeball-bg border-2 border-slate-900 shadow-md group-hover:animate-spin-slow" />
          <div className="leading-tight">
            <div className="font-display text-pokeyellow text-[10px] sm:text-xs tracking-widest drop-shadow">
              POKÉDEX
            </div>
            <div className="text-white text-[11px] sm:text-sm font-medium opacity-90">
              Gotta catch 'em all
            </div>
          </div>
        </NavLink>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkInactive}`
            }
          >
            Pokédex
          </NavLink>
          <NavLink
            to="/collections"
            className={({ isActive }) =>
              `${linkBase} flex items-center gap-2 ${
                isActive ? linkActive : linkInactive
              }`
            }
          >
            <span>Collections</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-pokeyellow text-slate-900 text-[11px] font-bold">
              {collectionCount}
            </span>
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${linkBase} flex items-center gap-2 ${
                isActive ? linkActive : linkInactive
              }`
            }
          >
            <span>Favorites</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-pokeyellow text-slate-900 text-[11px] font-bold">
              {favCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
