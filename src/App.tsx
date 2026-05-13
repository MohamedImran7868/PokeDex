import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "@PokeComponent/Navbar";
import Home from "@PokeFeature/Home";
import PokemonDetail from "@PokeFeature/PokemonDetail";
import Collections from "@PokeFeature/Collections";
import Favorites from "@PokeFeature/Favorites";
import { GlobalStyles } from "@PokeTheme/globalStyles";
import * as S from "./App.styles";

export default function App() {
  return (
    <>
      <GlobalStyles />
      <div css={S.appRoot}>
        <Navbar />
        <main css={S.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer css={S.footer}>
          <div css={S.footerInner}>
            Built with React, TypeScript & Redux Toolkit • Data from{" "}
            <a
              href="https://pokeapi.co/"
              target="_blank"
              rel="noreferrer"
              css={S.footerLink}
            >
              PokéAPI
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
