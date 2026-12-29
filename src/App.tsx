import { useEffect, useRef } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { useAppTranslation } from "@PokeI18n";
import Navbar from "@PokeComponent/Navbar";
import ScrollToTop from "@PokeComponent/ScrollToTop";
import Home from "@PokeFeature/Home";
import PokemonDetail from "@PokeFeature/PokemonDetail";
import Collections from "@PokeFeature/Collections";
import Compare from "@PokeFeature/Compare";
import Favorites from "@PokeFeature/Favorites";
import Team from "@PokeFeature/Team";
import WhosThat from "@PokeFeature/WhosThat";
import { GlobalStyles } from "@PokeTheme/globalStyles";
import * as S from "./App.styles";

export default function App() {
  const { t } = useAppTranslation();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  // Moving between Pokémon stays on one page, so its evolution can play.
  const page = pathname.split("/")[1];

  const lastPage = useRef(page);
  useEffect(() => {
    if (lastPage.current === page) return;
    lastPage.current = page;
    if (navigationType === "PUSH") window.scrollTo(0, 0);
  }, [page, navigationType]);

  return (
    <>
      <GlobalStyles />
      <div css={S.appRoot}>
        <Navbar />
        <main css={S.main}>
          <div key={page} css={S.routeEnter}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pokemon/:name" element={<PokemonDetail />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/team" element={<Team />} />
              <Route path="/play" element={<WhosThat />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
        <ScrollToTop />
        <footer css={S.footer}>
          <div css={S.footerInner}>
            {t("LblFooterBuiltWith")}{" "}
            <a
              href="https://pokeapi.co/"
              target="_blank"
              rel="noreferrer"
              css={S.footerLink}
            >
              {t("LblFooterPokeApi")}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
