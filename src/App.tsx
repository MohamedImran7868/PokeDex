import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Home from "@/pages/Home";
import PokemonDetail from "@/pages/PokemonDetail";
import Collections from "@/pages/Collections";
import Favorites from "@/pages/Favorites";

export default function App() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center text-xs text-slate-500">
          Built with React, TypeScript & Redux Toolkit • Data from{" "}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-pokered hover:underline"
          >
            PokéAPI
          </a>
        </div>
      </footer>
    </div>
  );
}
